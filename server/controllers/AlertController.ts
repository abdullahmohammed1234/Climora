import { Request, Response } from 'express';
import { Alert } from '../models/Alert';
import { AuthRequest } from '../middleware/auth';

export const getAlerts = async (req: Request, res: Response) => {
  try {
    const { type, severity, lat, lng, radiusSeconds } = req.query;
    const query: any = {};

    if (type) query.type = type;
    if (severity) query.severity = severity;

    // Geographic search could be added here if using $near or $geoWithin
    // For now, simple find
    const alerts = await (Alert as any).find(query)
      .sort({ timestamp: -1 })
      .populate('reportedBy', 'name');
    
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch alerts' });
  }
};

export const createAlert = async (req: AuthRequest, res: Response) => {
  try {
    const alertData = req.body;
    const alert = new Alert({
      ...alertData,
      reportedBy: req.user?.id,
      timestamp: new Date()
    });

    await alert.save();
    res.status(201).json(alert);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create alert' });
  }
};

export const verifyAlert = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const alert = await (Alert as any).findByIdAndUpdate(
      id, 
      { isVerified: true, verifiedBy: req.user?.id }, 
      { new: true }
    );
    
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json(alert);
  } catch (error) {
    res.status(500).json({ error: 'Failed to verify alert' });
  }
};
