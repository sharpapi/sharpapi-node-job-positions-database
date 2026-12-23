![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Job Positions Database API for Node.js

## 💼 Access comprehensive job positions database — powered by SharpAPI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-job-positions-database.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-job-positions-database)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-job-positions-database.svg)](LICENSE)

**SharpAPI Job Positions Database** provides access to a comprehensive database of job positions with detailed information about roles, responsibilities, and requirements. Perfect for HR tech applications and career platforms.

Learn more about the [Job Positions API](https://sharpapi.com/en/catalog/utility/job-positions-api) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Use Cases](#use-cases)
7. [API Endpoint](#api-endpoint)
8. [Error Handling](#error-handling)
9. [Related Packages](#related-packages)
10. [License](#license)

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

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiJobPositionsDatabaseService(apiKey);

async function listPositions() {
  try {
    // Synchronous: no job, no polling
    const response = await service.getJobPositionsList({ name: 'Engineer', per_page: 20 });
    console.log('Total:', response.data.meta.total);
    response.data.data.forEach((position) => console.log(position.id, position.name));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

listPositions();
```

---

## API Documentation

### Methods

This utility provides synchronous data access. Refer to the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsec) for query parameters and response format.

- `getJobPositionsList(options)`: paginated list. Options: `page`, `per_page` (default 15, max 100), `name` (partial match), `include_related` (adds `related_job_positions` with `weight`).
- `getJobPositionDetails(uuid)`: one job position with its `related_job_positions`.

### Response Format

Returns JSON data immediately (synchronous operation). Each method returns the axios response; the body is in `response.data`. Job positions have `id`, `name`, `slug`; the list adds `links` and `meta`, the details wrap the position in `data`.

---

## Examples

### Basic Example

```javascript
const { SharpApiJobPositionsDatabaseService } = require('@sharpapi/sharpapi-node-job-positions-database');

const service = new SharpApiJobPositionsDatabaseService(process.env.SHARP_API_KEY);

async function main() {
  const position = (await service.getJobPositionDetails('1ef266de-5a6c-67d6-86a1-06bb2780ed98')).data.data;
  console.log(position.name);
  position.related_job_positions.forEach((related) => console.log(related.name, related.weight));
}

main().catch(console.error);
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/utility/job-positions-api).

---

## Use Cases

- **Job Boards**: Populate job listings with standardized position data
- **Career Planning**: Help users explore career options
- **HR Systems**: Integrate standardized job titles and descriptions
- **Recruitment Tools**: Enable consistent job position naming
- **Talent Management**: Structure organizational roles and hierarchies
- **Skills Mapping**: Link positions to required skills and qualifications

---

## API Endpoint

**GET** `/utilities/job_positions_list`, **GET** `/utilities/job_positions_details/{uuid}`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsec)
- [Product Page](https://sharpapi.com/en/catalog/utility/job-positions-api)

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. Results are in `response.data`.

---

## Related Packages

- [@sharpapi/sharpapi-node-related-job-positions](https://www.npmjs.com/package/@sharpapi/sharpapi-node-related-job-positions)
- [@sharpapi/sharpapi-node-job-description](https://www.npmjs.com/package/@sharpapi/sharpapi-node-job-description)
- [@sharpapi/sharpapi-node-skills-database](https://www.npmjs.com/package/@sharpapi/sharpapi-node-skills-database)

Related APIs on SharpAPI.com:

- [Skills Database API](https://sharpapi.com/en/catalog/utility/skills-database-api)
- [Related Job Positions Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/related-job-positions-generator)
- [Job Description Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/job-description-generator)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-job-positions-database/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
