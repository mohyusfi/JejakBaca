import { config } from '../config/index.js';
import { publicJournalService } from '../service/publicJournal.service.js';

export const publicJournalController = {
  /**
   * Endpoint GET /api/v1/public-journals (deprecated, tetap aktif untuk backward compatibility)
   * @param {import('node:http').IncomingMessage} req
   * @param {import('node:http').ServerResponse} res
   */
  async searchPublicJournals(req, res) {
    res.setHeader('X-API-Version', 'v1');
    res.setHeader('Deprecation', 'true');
    res.setHeader('Sunset', config.apiV1Sunset);
    res.setHeader('Link', '</api/v2/public-journals>; rel="successor-version"');

    const { items, meta } = await publicJournalService.searchPublicJournals(req.query);

    res.json(200, {
      success: true,
      message: 'Jurnal publik berhasil diambil',
      data: items,
      meta,
    });
  },

  /**
   * Endpoint GET /api/v2/public-journals
   * @param {import('node:http').IncomingMessage} req
   * @param {import('node:http').ServerResponse} res
   */
  async searchPublicJournalsV2(req, res) {
    res.setHeader('X-API-Version', 'v2');

    const { items, meta } = await publicJournalService.searchPublicJournalsV2(req.query);

    res.json(200, {
      success: true,
      message: 'Jurnal publik berhasil diambil',
      data: items,
      meta,
    });
  },
};

export default publicJournalController;
