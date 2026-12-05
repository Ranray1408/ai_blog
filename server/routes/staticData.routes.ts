import { Router, Request, Response } from 'express';
import { getBlockData, getBlockDataAdmin, setBlockDataAdmin } from '../controllers/blocksData.controller';

const router = Router();

const getApisData = [
	{ apiName: '/header', blockKey: 'header_data' },
	{ apiName: '/heroBanner', blockKey: 'hero_banner' },
	{ apiName: '/linkBlocks', blockKey: 'link_blocks' },
	{ apiName: '/titleBlock', blockKey: 'title_blocks_data' },
	{ apiName: '/blogInfoBlock', blockKey: 'blog_info_block' },
	{ apiName: '/membersList', blockKey: 'members_list' },
	{ apiName: '/downloadBlocks', blockKey: 'download_blocks' },
	{ apiName: '/titleLinksBlock', blockKey: 'title_links_block' },
	{ apiName: '/footer', blockKey: 'footer_data' },
	{ apiName: '/contactsPage', blockKey: 'contacts_page_data' },
	{ apiName: '/ctaCustomers', blockKey: 'cta_customers' },
];

getApisData.forEach(({ apiName, blockKey }) => {
	router.get(apiName, (req: Request, res: Response) => {
		getBlockData(req, res, blockKey);
	});

	const adminPath = `${apiName}/adminData`;

	router.get(adminPath, (req: Request, res: Response) => {
		getBlockDataAdmin(req, res, blockKey);
	});

	router.post(adminPath, (req: Request, res: Response) => {
		setBlockDataAdmin(req, res, blockKey);
	});
});

export default router;
