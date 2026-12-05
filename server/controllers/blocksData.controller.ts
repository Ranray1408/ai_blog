import { getBlockContent, getBlockContentAdmin, setBlockContentAdmin } from '../services/blocksData.services';
import { Request, Response } from 'express';

export async function getBlockData(req: Request, res: Response, blockKey: string): Promise<void> {
	try {
		const data = await getBlockContent(blockKey);

		res.json(data);
	} catch (error) {
		console.error('Error while parsing or reading file:', error);
		res.status(500).json({ error: 'No data' });
	}
};

export async function getBlockDataAdmin(req: Request, res: Response, blockKey: string): Promise<void> {
	try {
		const dataRow = await getBlockContentAdmin(blockKey);
		const total = dataRow.length;

		res
			.set('Content-Range', `customers 0-${total - 1}/${total}`)
			.set('Access-Control-Expose-Headers', 'Content-Range')
			.status(200).json(dataRow);
	} catch (error) {
		console.error('Error while parsing or reading file:', error);
		res.status(500).json({ error: 'No data' });
	}
};

export async function setBlockDataAdmin(req: Request, res: Response, blockKey: string): Promise<void> {
	try {
		const newBlockData = req.body.data;

		if (!blockKey || !newBlockData) {
			res.status(400).json({ success: false, message: 'Missing data' });
			return;
		}

		await setBlockContentAdmin(blockKey, newBlockData);

		res.status(200).json({ success: true, message: 'Block data updated successfully' });
	} catch (error) {
		console.error('Error in setBlockDataAdmin controller:', error);
		res.status(500).json({ success: false, message: 'Failed to update block data' });
	}
};
