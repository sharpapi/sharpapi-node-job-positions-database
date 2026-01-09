![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Job Positions Database API for Node.js

## 💼 Access comprehensive job positions database — powered by SharpAPI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-job-positions-database.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-job-positions-database)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-job-positions-database.svg)](https://github.com/sharpapi/sharpapi-node-client/blob/master/LICENSE.md)

**SharpAPI Job Positions Database** provides access to a comprehensive database of professional job positions with categories, industries, levels, and related positions. Perfect for HR applications, job boards, and career platforms.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-job-positions-database
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiJobPositionsDatabaseService } = require('@sharpapi/sharpapi-node-job-positions-database');

const apiKey = process.env.SHARP_API_KEY;
const service = new SharpApiJobPositionsDatabaseService(apiKey);

async function browseJobPositions() {
  try {
    // Get list of all job positions
    const positions = await service.getJobPositionsList();
    console.log(`Found ${positions.length} job positions`);

    // Search for specific positions
    const results = await service.searchJobPositions('Software Engineer', {
      limit: 10,
      level: 'senior'
    });

    results.forEach(position => {
      console.log(`${position.title} - ${position.category}`);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
}

browseJobPositions();
```

---

## API Documentation

### Methods

#### `getJobPositionsList(): Promise<object>`
Get complete list of all available job positions.

#### `getJobPositionDetails(uuid: string): Promise<object>`
Get detailed information about a specific job position.

#### `searchJobPositions(query: string, options?:object): Promise<object>`
Search job positions by title or keyword with filters.

**Options:**
- `limit` (number): Maximum results
- `offset` (number): Pagination offset
- `category` (string): Filter by category
- `industry` (string): Filter by industry
- `level` (string): Filter by job level

#### `getJobCategories(): Promise<object>`
Get all job categories.

#### `getIndustries(): Promise<object>`
Get all industries.

#### `getJobLevels(): Promise<object>`
Get all job levels.

#### `getRelatedJobPositions(jobPositionId: string, options?: object): Promise<object>`
Get related job positions.

#### `validateJobPosition(jobPositionTitle: string): Promise<object>`
Validate if a job position exists.

#### `getRecommendedSkills(jobPositionId: string, options?: object): Promise<object>`
Get recommended skills for a job position.

---

## Examples

### Job Board Integration

```javascript
const service = new SharpApiJobPositionsDatabaseService(process.env.SHARP_API_KEY);

async function buildJobFilters() {
  const [categories, industries, levels] = await Promise.all([
    service.getJobCategories(),
    service.getIndustries(),
    service.getJobLevels()
  ]);

  return {
    categories: categories.map(c => ({ id: c.id, name: c.name })),
    industries: industries.map(i => ({ id: i.id, name: i.name })),
    levels: levels.map(l => ({ id: l.id, name: l.name }))
  };
}

const filters = await buildJobFilters();
console.log('Available Filters:', filters);
```

### Career Path Recommendations

```javascript
const service = new SharpApiJobPositionsDatabaseService(process.env.SHARP_API_KEY);

async function suggestCareerPath(currentPosition) {
  const related = await service.getRelatedJobPositions(currentPosition, {
    limit: 5
  });

  console.log('Career Path Suggestions:');
  related.forEach((position, index) => {
    console.log(`${index + 1}. ${position.title}`);
    console.log(`   Similarity: ${position.weight}/10`);
    console.log(`   Category: ${position.category}`);
  });

  return related;
}

await suggestCareerPath('software-engineer-id');
```

---

## Use Cases

- **Job Boards**: Standardized job position listings
- **ATS Systems**: Job position validation
- **Career Platforms**: Career path recommendations
- **HR Applications**: Position database and management
- **Recruitment Tools**: Position categorization
- **Skills Mapping**: Position-to-skills relationships

---

## API Endpoint

**GET** `/utilities/job_positions_list`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsW5)
- [Product Page](https://sharpapi.com/en/catalog/utility/job-positions-api)

---

## Related Packages

- [@sharpapi/sharpapi-node-related-job-positions](https://www.npmjs.com/package/@sharpapi/sharpapi-node-related-job-positions) - AI-powered related positions
- [@sharpapi/sharpapi-node-skills-database](https://www.npmjs.com/package/@sharpapi/sharpapi-node-skills-database) - Skills database
- [@sharpapi/sharpapi-node-client](https://www.npmjs.com/package/@sharpapi/sharpapi-node-client) - Full SharpAPI SDK

---

## License

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-client/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
