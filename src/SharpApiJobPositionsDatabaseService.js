const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');

/**
 * Service for accessing Job Positions Database API using SharpAPI.com
 */
class SharpApiJobPositionsDatabaseService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiJobPositionsDatabaseService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, '@sharpapi/sharpapi-node-job-positions-database/1.0.1');
  }

  /**
   * Get list of all available job positions
   *
   * @returns {Promise<object>} - List of job positions
   */
  async getJobPositionsList() {
    const response = await this.makeRequest('GET', '/utilities/job_positions_list');
    return response.data;
  }

  /**
   * Get detailed information about a specific job position by UUID
   *
   * @param {string} uuid - The UUID of the job position
   * @returns {Promise<object>} - Job position information
   */
  async getJobPositionDetails(uuid) {
    const response = await this.makeRequest('GET', `/utilities/job_positions_details/${uuid}`);
    return response.data;
  }

  /**
   * Get information about a specific job position by ID (alias for getJobPositionDetails)
   *
   * @param {string} jobPositionId - The ID of the job position
   * @returns {Promise<object>} - Job position information
   */
  async getJobPositionById(jobPositionId) {
    return this.getJobPositionDetails(jobPositionId);
  }

  /**
   * Search for job positions by title or keyword
   *
   * @param {string} query - The search query
   * @param {object} [options] - Additional options for search
   * @param {number} [options.limit=20] - Maximum number of results to return
   * @param {number} [options.offset=0] - Number of results to skip
   * @param {string} [options.category] - Filter by job category
   * @param {string} [options.industry] - Filter by industry
   * @param {string} [options.level] - Filter by job level (entry, mid, senior, etc.)
   * @returns {Promise<object>} - Search results
   */
  async searchJobPositions(query, options = {}) {
    const data = { query, ...options };
    const response = await this.makeRequest('GET', '/utility/job-positions/search', data);
    return response.data;
  }

  /**
   * Get all job categories
   *
   * @returns {Promise<object>} - List of job categories
   */
  async getJobCategories() {
    const response = await this.makeRequest('GET', '/utility/job-positions/categories');
    return response.data;
  }

  /**
   * Get all industries
   *
   * @returns {Promise<object>} - List of industries
   */
  async getIndustries() {
    const response = await this.makeRequest('GET', '/utility/job-positions/industries');
    return response.data;
  }

  /**
   * Get all job levels
   *
   * @returns {Promise<object>} - List of job levels
   */
  async getJobLevels() {
    const response = await this.makeRequest('GET', '/utility/job-positions/levels');
    return response.data;
  }

  /**
   * Get related job positions for a specific job position
   *
   * @param {string} jobPositionId - The ID of the job position
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=10] - Maximum number of related job positions to return
   * @returns {Promise<object>} - Related job positions
   */
  async getRelatedJobPositions(jobPositionId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/job-positions/${jobPositionId}/related`, data);
    return response.data;
  }

  /**
   * Get job positions by category
   *
   * @param {string} categoryId - The ID of the category
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=20] - Maximum number of job positions to return
   * @param {number} [options.offset=0] - Number of job positions to skip
   * @returns {Promise<object>} - Job positions in the category
   */
  async getJobPositionsByCategory(categoryId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/job-positions/category/${categoryId}`, data);
    return response.data;
  }

  /**
   * Get job positions by industry
   *
   * @param {string} industryId - The ID of the industry
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=20] - Maximum number of job positions to return
   * @param {number} [options.offset=0] - Number of job positions to skip
   * @returns {Promise<object>} - Job positions in the industry
   */
  async getJobPositionsByIndustry(industryId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/job-positions/industry/${industryId}`, data);
    return response.data;
  }

  /**
   * Get job positions by level
   *
   * @param {string} levelId - The ID of the level
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=20] - Maximum number of job positions to return
   * @param {number} [options.offset=0] - Number of job positions to skip
   * @returns {Promise<object>} - Job positions at the level
   */
  async getJobPositionsByLevel(levelId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/job-positions/level/${levelId}`, data);
    return response.data;
  }

  /**
   * Validate if a job position exists in the database
   *
   * @param {string} jobPositionTitle - The title of the job position to validate
   * @returns {Promise<object>} - Validation result
   */
  async validateJobPosition(jobPositionTitle) {
    const data = { job_position: jobPositionTitle };
    const response = await this.makeRequest('POST', '/utility/job-positions/validate', data);
    return response.data;
  }

  /**
   * Get recommended skills for a job position
   *
   * @param {string} jobPositionId - The ID of the job position
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=20] - Maximum number of skills to return
   * @returns {Promise<object>} - Recommended skills
   */
  async getRecommendedSkills(jobPositionId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/job-positions/${jobPositionId}/skills`, data);
    return response.data;
  }
}

module.exports = { SharpApiJobPositionsDatabaseService };