const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for accessing Job Positions Database API using SharpAPI.com
 *
 * Provides access to a comprehensive database of job positions with detailed information.
 * All endpoints are synchronous and return immediate responses.
 */
class SharpApiJobPositionsDatabaseService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiJobPositionsDatabaseService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Get list of all available job positions (synchronous endpoint)
   *
   * Retrieves a paginated list of job positions with optional filtering.
   *
   * @param {object} [options={}] - Query options
   * @param {number} [options.page=1] - Page number for pagination
   * @param {number} [options.per_page=10] - Items per page (default 10, min 0, max 100)
   * @param {boolean} [options.include_related] - Include related job positions with weights
   * @param {string} [options.name] - Filter by job position name
   * @returns {Promise<object>} - Paginated list of job positions with data, links, and meta
   *
   * @example
   * const positions = await service.getJobPositionsList({ page: 2, per_page: 50, name: 'Developer' });
   * console.log('Total positions:', positions.meta.total);
   * console.log('Current page:', positions.meta.current_page);
   * positions.data.forEach(pos => console.log(pos.name));
   */
  async getJobPositionsList(options = {}) {
    const response = await this.makeRequest('GET', '/utilities/job_positions_list', options);
    return response;
  }

  /**
   * Get detailed information about a specific job position by UUID (synchronous endpoint)
   *
   * @param {string} uuid - The UUID of the job position
   * @returns {Promise<object>} - Detailed job position information including name, description, related positions, etc.
   *
   * @example
   * const position = await service.getJobPositionDetails('1ef266de-5a6c-67d6-86a1-06bb2780ed98');
   * console.log('Position:', position.name);
   * console.log('Description:', position.description);
   */
  async getJobPositionDetails(uuid) {
    const response = await this.makeRequest('GET', `/utilities/job_positions_details/${uuid}`);
    return response;
  }
}

module.exports = { SharpApiJobPositionsDatabaseService };