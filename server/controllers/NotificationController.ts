import { Request, Response } from 'express';
import webpush from 'web-push';
import { User } from '../models/User.js';

// Initialize web-push with VAPID keys
function initWebPush() {
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  let email = process.env.VAPID_EMAIL || 'mailto:admin@climora.com';

  if (publicKey && privateKey) {
    // Ensure email starts with mailto: or is a valid URL
    if (email.includes('@') && !email.startsWith('mailto:') && !email.startsWith('http')) {
      email = `mailto:${email}`;
    }

    webpush.setVapidDetails(email, publicKey, privateKey);
    return true;
  }
  return false;
}

initWebPush();

export class NotificationController {
  static async subscribe(req: Request, res: Response) {
    try {
      // Ensure initialized (in case env loaded late)
      initWebPush();
      
      const { subscription } = req.body;
      const userId = (req as any).user?.id;

      if (!subscription) {
        return res.status(400).json({ error: 'Subscription object is required' });
      }

      // In a real app, you would save this subscription to the user in the database
      // For this implementation, we'll assume we update the user model
      if (userId) {
        await (User as any).findByIdAndUpdate(userId, {
          $push: { pushSubscriptions: subscription }
        });
      }

      res.status(201).json({ message: 'Subscribed successfully' });
    } catch (error) {
      console.error('Push Subscription Error:', error);
      res.status(500).json({ error: 'Failed to subscribe' });
    }
  }

  static async sendNotification(req: Request, res: Response) {
    try {
      initWebPush();
      const { title, body, userId } = req.body;

      if (!title || !body) {
        return res.status(400).json({ error: 'Title and body are required' });
      }

      // If userId is provided, send to that user, otherwise send to all (broadcast)
      // This is a simplified version
      const users = userId 
        ? await (User as any).find({ _id: userId }) 
        : await (User as any).find({ "pushSubscriptions.0": { $exists: true } });

      const notifications = users.flatMap((user: any) => 
        (user.pushSubscriptions || []).map((sub: any) => 
          webpush.sendNotification(sub, JSON.stringify({ title, body }))
            .catch(err => {
              if (err.statusCode === 404 || err.statusCode === 410) {
                console.log('Subscription has expired or is no longer valid');
                // Remove invalid subscription
                (User as any).findByIdAndUpdate(user._id, {
                  $pull: { pushSubscriptions: sub }
                }).exec();
              } else {
                console.error('Error sending notification:', err);
              }
            })
        )
      );

      await Promise.all(notifications);
      res.json({ message: 'Notifications sent' });
    } catch (error) {
      console.error('Send Notification Error:', error);
      res.status(500).json({ error: 'Failed to send notifications' });
    }
  }

  static getPublicKey(req: Request, res: Response) {
    initWebPush();
    res.json({ publicKey: process.env.VAPID_PUBLIC_KEY });
  }
}
