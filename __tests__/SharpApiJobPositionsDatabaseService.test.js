const { SharpApiJobPositionsDatabaseService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiJobPositionsDatabaseService', () => {
  let service;

  beforeEach(() => {
    service = new SharpApiJobPositionsDatabaseService('test-api-key');
  });

  test('gets /utilities/job_positions_list with the query options and returns the response', async () => {
    const response = { data: { data: [{ id: 'abc', name: 'Software Engineer', slug: 'software-engineer' }], links: {}, meta: { total: 1 } } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const result = await service.getJobPositionsList({ name: 'Engineer', per_page: 50, page: 2, include_related: true });

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/job_positions_list', {
      name: 'Engineer',
      per_page: 50,
      page: 2,
      include_related: true,
    });
    expect(result).toBe(response);
  });

  test('gets /utilities/job_positions_list with no options by default', async () => {
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { data: [] } });

    await service.getJobPositionsList();

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/job_positions_list', {});
  });

  test('gets /utilities/job_positions_details/{uuid} and returns the response', async () => {
    const response = { data: { data: { id: '5de4887a-0dfd-49b6-8edb-9280e468c210', name: 'Software Engineer' } } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const result = await service.getJobPositionDetails('5de4887a-0dfd-49b6-8edb-9280e468c210');

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/job_positions_details/5de4887a-0dfd-49b6-8edb-9280e468c210');
    expect(result).toBe(response);
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-job-positions-database/${version}`);
  });
});
