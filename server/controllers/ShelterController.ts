import { Request, Response } from 'express';
import { Shelter } from '../models/Shelter';
import { AuthRequest } from '../middleware/auth';

export const getShelters = async (req: Request, res: Response) => {
  try {
    const { facilities, openOnly } = req.query;
    const query: any = {};
    
    if (openOnly === 'true') query.isOpen = true;
    if (facilities) {
      const facilityList = (facilities as string).split(',');
      query.facilities = { $all: facilityList };
    }

    const shelters = await Shelter.find(query);
    res.json(shelters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch shelters' });
  }
};

export const createShelter = async (req: AuthRequest, res: Response) => {
  try {
    const shelter = new Shelter(req.body);
    await shelter.save();
    res.status(201).json(shelter);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create shelter' });
  }
};

export const updateShelterCapacity = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { current } = req.body;
    
    const shelter = await (Shelter as any).findByIdAndUpdate(
      id,
      { 'capacity.current': current, lastUpdated: new Date() },
      { new: true }
    );
    
    if (!shelter) return res.status(404).json({ error: 'Shelter not found' });
    res.json(shelter);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update shelter capacity' });
  }
};
