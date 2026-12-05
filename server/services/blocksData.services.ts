
import pool from '../db';
import { PageBlock } from '../types/pageBlock';
import { logAndThrow } from '../utils/errors';


export async function getBlockContent(blockName: string): Promise<unknown> {
	if (!blockName) throw new Error('Empty block name');

	try {
		const blocksData = await pool.query<Pick<PageBlock, 'data'>>(
			'SELECT data FROM page_blocks WHERE block_key=$1',
			[blockName]
		);

		if (!blocksData.rows.length) {
			throw new Error('No data');
		}

		return blocksData.rows[0].data;
	} catch (error) {
		logAndThrow(error, 'getBlockContent');
	}
}


export async function getBlockContentAdmin(blockName: string): Promise<PageBlock[]> {
	if (!blockName) throw new Error('Empty block name');

	try {
		const blocksData = await pool.query<PageBlock>(
			'SELECT * FROM page_blocks WHERE block_key=$1',
			[blockName]
		);

		if (!blocksData.rows.length) {
			throw new Error('No data');
		}

		return blocksData.rows;
	} catch (error) {
		logAndThrow(error, 'getBlockContentAdmin');
	}
}

export async function setBlockContentAdmin(blockName: string, newBlockData: PageBlock['data']): Promise<PageBlock> {
	if (!blockName) throw new Error('Empty block name');
	if (!newBlockData) throw new Error('No new data provided');

	try {
		const updateResult = await pool.query<PageBlock>(
			`UPDATE page_blocks
			 SET data = $1
			 WHERE block_key = $2
			 RETURNING *`,
			[newBlockData, blockName]
		);

		if (!updateResult.rows.length) {
			throw new Error('No block found to update');
		}

		return updateResult.rows[0];
	} catch (error) {
		logAndThrow(error, 'setBlockContentAdmin');
	}
};
