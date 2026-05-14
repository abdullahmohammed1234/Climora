import { Response } from 'express';
import { SOSRequest } from '../models/SOSRequest';
import { User } from '../models/User';
import { AuthRequest } from '../middleware/auth';

export const createSOS = async (req: AuthRequest, res: Response) => {
  try {
    const { location, message, phone, priority } = req.body;
    
    const sos = new SOSRequest({
      user: req.user?.id,
      location,
      message,
      phone,
      priority: priority || 'critical',
      timestamp: new Date()
    });

    await sos.save();
    
    // Notify Circle of Safety (Emergency Contacts)
    if (req.user?.id) {
      const user = await (User as any).findById(req.user.id);
      if (user && user.emergencyContacts && user.emergencyContacts.length > 0) {
        console.log(`[CIRCLE OF SAFETY] Notifying ${user.emergencyContacts.length} contacts for user ${user.name}`);
        user.emergencyContacts.forEach((contact: any) => {
          console.log(`[SMS/WHATSAPP] Sending location pulse to ${contact.name} (${contact.phone})`);
        });
      }
    }
    
    // In a real app, this would trigger Socket.io or push notifications to responders
    console.log(`[SOS ALERT] Critical request from ${req.user?.role || 'anonymous'} at ${JSON.stringify(location)}`);
    
    res.status(201).json(sos);
  } catch (error) {
    res.status(400).json({ error: 'Failed to submit SOS request' });
  }
};

export const getSOSRequests = async (req: AuthRequest, res: Response) => {
  try {
    // Only responders or admins should list all SOS requests
    const query = req.user?.role === 'user' ? { user: req.user.id } : {};
    
    const requests = await (SOSRequest as any).find(query)
      .sort({ timestamp: -1 })
      .populate('user', 'name email');
      
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch SOS requests' });
  }
};

export const updateSOSStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const sos = await (SOSRequest as any).findByIdAndUpdate(
      id,
      { status, assignedResponder: req.user?.id },
      { new: true }
    );
    
    if (!sos) return res.status(404).json({ error: 'SOS request not found' });
    res.json(sos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update SOS status' });
  }
};
