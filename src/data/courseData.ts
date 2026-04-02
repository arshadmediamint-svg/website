export interface Module {
  title: string;
  topics: string[];
}

export interface CourseSection {
  title: string;
  modules: Module[];
}

export const courseData: CourseSection[] = [
  {
    title: 'Overview of Cloud',
    modules: [
      {
        title: 'Basics of Cloud Computing',
        topics: [
          'What is Cloud?',
          'Types of Cloud deployment models - Private Cloud, Public Cloud, Hybrid Cloud',
          'Types of Cloud Services - IaaS, PaaS, SaaS',
        ],
      },
      {
        title: 'Cloud computing Platforms / Vendors',
        topics: ['Azure', 'AWS – Amazon Web Services', 'GCP – Google Cloud Platform'],
      },
      {
        title: 'Introduction to Azure',
        topics: [
          'Azure Portal Walkthrough',
          'What is Subscription?',
          'What is a Resource Group?',
          'What is a Resource?',
        ],
      },
      {
        title: 'Overview of Azure Resources / Services',
        topics: [
          'Data Factory',
          'Azure Databricks',
          'BLOB Storage, Data Lake Storage Gen1 and Gen2',
          'Azure SQL Server, SQL Database',
          'Key Vault',
          'Function App',
          'Logic Apps',
        ],
      },
      {
        title: 'Introduction to Big Data',
        topics: [
          'What is Data?',
          'What is Big Data?',
          'Data Sources of Big Data',
          'Characteristics of Big Data',
          'Variety, Velocity, Volume, Veracity, Value',
          'Types of Data - Structured, Semi-structured, Unstructured',
        ],
      },
      {
        title: 'Python Basics',
        topics: [
          'Variables',
          'DataTypes',
          'Operators',
          'Collections',
          'Functions',
          'Packages and Modules',
        ],
      },
      {
        title: 'Basics of SQL',
        topics: [
          'DQL Commands (select)',
          'DDL commands (create, alter, drop, truncate)',
          'DML Commands (insert, update, delete, merge)',
          'Joins',
          'Window functions',
          'Aggregate functions',
          'Views',
          'Stored procedures and functions',
          'Indexes',
          'CTE',
          'Slowly changing dimensions (Type1, Type2)',
        ],
      },
      {
        title: 'Overview of Azure Storage Accounts',
        topics: [
          'Types of storage accounts',
          'Blob storage',
          'Access Tiers',
          'Data Replication Policies',
          'Azure Data Lake Storage Gen2',
        ],
      },
      {
        title: 'Azure Key Vault',
        topics: [
          'Introduction to Key Vault',
          'Keys, Secrets, Certificates',
          'Creating and configuring Key Vault',
        ],
      },
    ],
  },
  {
    title: 'Azure Databricks',
    modules: [
      {
        title: 'Introduction to BigData',
        topics: [
          'What is Data?',
          'What is Database?',
          'What is BigData?',
          'What are the challenges of BigData?',
          'Why Traditional Databases Don\'t handle Bigdata',
        ],
      },
      {
        title: 'Introduction to Hadoop',
        topics: [
          'What is Hadoop?',
          'How Hadoop overcome bigdata challenges',
          'Hadoop Architecture',
          'Hadoop Daemons',
          'HDFS',
          'YARN',
          'MapReduce',
        ],
      },
      {
        title: 'Introduction to Spark',
        topics: [
          'Spark Architecture',
          'Spark internals',
          'Spark RDD',
          'Spark DataFrame',
          'Spark Streaming',
        ],
      },
      {
        title: 'Introduction To Databricks',
        topics: [
          'What is Databricks?',
          'Databricks Architecture',
          'Working in Databricks workspace',
          'Working with Databricks notebook',
        ],
      },
      {
        title: 'Working with Databricks FileSystem - DBFS',
        topics: [
          'What is DBFS?',
          'DBFS commands - mkdirs, cp, mv, head, put, rm, rmdir',
          'How to handle multiple files in DBFS',
          'How to process the files in DBFS',
          'How to archive the files in DBFS',
        ],
      },
      {
        title: 'Databricks - Spark Core',
        topics: [
          'RDD Programming',
          'Operations on RDD',
          'Transformations - Narrow',
          'Transformations - Wide',
          'Actions',
          'Loading Data and Saving Data',
          'Key Value Pair RDD',
          'Broadcast variables',
        ],
      },
      {
        title: 'Databricks - Spark-SQL- DataFrames',
        topics: [
          'Creating Data Frames',
          'DataFrames internal execution',
          'Transformations using DataFrame API',
          'Actions using DataFrame API',
          'User-defined functions in Spark SQL',
        ],
      },
      {
        title: 'Databricks - Handle multiple file formats',
        topics: [
          'CSV Data',
          'JSON Data',
          'Parquet files',
          'Excel files',
          'ORC file format',
        ],
      },
      {
        title: 'Databricks utilities',
        topics: [
          'credentials utility',
          'FileSystem utility',
          'Notebook utility',
          'secrets utility',
          'widgets utility',
        ],
      },
      {
        title: 'Databricks Cluster Management',
        topics: [
          'Creating and configuring clusters',
          'Managing Clusters',
          'Displaying clusters',
          'Starting a cluster',
          'Terminating a cluster',
          'Delete a cluster',
          'Cluster Information',
          'Cluster logs',
          'Types of Clusters - All purpose clusters, Job cluster',
          'Clusters Mode - Standard, High Concurrency',
          'Autoscaling',
          'Databricks runtime versions',
        ],
      },
      {
        title: 'Databricks – Batch Processing',
        topics: [
          'Historical Data load',
          'Incremental Data load',
          'Date Transformations',
          'Aggregations',
          'Join Operations',
          'Window functions',
          'Union operations',
        ],
      },
      {
        title: 'Introduction to Azure',
        topics: [
          'Azure Portal Walkthrough',
          'What is Subscription?',
          'What is a Resource Group?',
          'What is a Resource?',
          'Overview of Azure Resources / Services',
          'Azure Databricks',
          'BLOB Storage, Data Lake Storage Gen2',
          'Azure SQL Server, SQL Database',
          'Key Vault',
        ],
      },
      {
        title: 'Databricks Integration',
        topics: [
          'Blob storage storage',
          'Azure Datalake storage gen2',
          'Azure SQL Database',
          'Synapse',
          'Azure Keyvault',
        ],
      },
      {
        title: 'Databricks – Streaming API',
        topics: [
          'What is streaming?',
          'Process streaming using Pyspark API',
          'Handling bad records',
          'Stream data into Gen2lake',
          'Load the data into Tables',
        ],
      },
      {
        title: 'Databricks – Lakehouse (Delta Lake)',
        topics: [
          'Difference between Data lake and Delta Lake',
          'Introduction to Deltalake',
          'Features of DeltaLake',
          'How to create delta table',
          'How to DML operations in Delta Table',
          'Merge statements',
          'Handling SCD Type1 and Type2',
          'Handling Data Deduplication in delta tables',
          'Handling streaming Data in Delta lake',
        ],
      },
      {
        title: 'Delta Lake: Medallion Architecture',
        topics: [
          'Implement the Bronze Layer (Raw Data)',
          'Implement the Silver Layer (Cleansed & Transformed Data)',
          'Implement the Gold Layer (Curated, Business-Ready Data)',
        ],
      },
      {
        title: 'Workflows in Databricks',
        topics: [
          'Introduction to workflows',
          'Create, run and manage Databricks jobs',
          'Schedule Databricks jobs',
          'Monitor Databricks Jobs',
        ],
      },
      {
        title: 'Azure DevOps – Repos',
        topics: [
          'What are DevOps Repos',
          'Integrate databricks notebooks with Repos',
          'Commit, Sync notebooks to and from Repos',
        ],
      },
      {
        title: 'SDLC and Agile methodology',
        topics: [],
      },
      {
        title: 'End to End Data Migration Project',
        topics: ['From On Premises to Cloud'],
      },
      {
        title: 'Interview Preparation',
        topics: ['Interview Questions', 'Mock Interviews'],
      },
    ],
  },
  {
    title: 'Azure Data Factory',
    modules: [
      {
        title: 'Azure Data Factory Fundamentals',
        topics: [
          'What is Azure Data Factory?',
          'Azure Data Factory Architecture',
          'Azure Data Factory Portal UI',
          'Top-level concepts - Pipelines, Activities, Linked services, Datasets, Triggers, Data Flows, Integration Runtimes',
        ],
      },
      {
        title: 'Pipeline',
        topics: [
          'What is a Pipeline?',
          'Create a new pipeline',
          'Organize pipelines into folders',
          'Debug pipeline',
          'Publish pipeline',
          'Parameters / Pipeline Parameters',
        ],
      },
      {
        title: 'Linked Service',
        topics: [
          'What is a Linked Service?',
          'Create a Linked Service for BLOB, SQL Database, SQL Server, Data Lake Storage Gen1, Azure Data Lake Storage Gen2',
          'Parameters / Linked Service Parameterization',
        ],
      },
      {
        title: 'DataSets',
        topics: [
          'What is a Data Set?',
          'Create a Data Set for Avro, Binary, CSV, Excel, JSON, ORC, Parquet, XML in BLOB/ADLS Gen1/ADLS Gen2',
          'Create a Data Set for Table in SQL Database, SQL Server, Oracle Database',
          'Parameters / Data Set Parameterization',
        ],
      },
      {
        title: 'Activities',
        topics: [
          'Wait',
          'Variables - Create a variable, Set variable, Append variable',
          'Copy Data - General, Source, Sink, Mapping, Settings, User Properties',
          'Copy file(s) from one BLOB Container to another Container',
          'Copy data / file from BLOB to SQL Database / ADLS Gen2',
          'Databricks Notebook',
          'Azure Function',
          'Lookup, Stored Procedure',
          'Get Metadata, Delete',
          'Execute Pipeline',
          'Validation, Fail',
          'Iteration & Conditionals - Filter, ForEach, If Condition, Switch, Until',
        ],
      },
      {
        title: 'Triggers',
        topics: [
          'What is a Trigger?',
          'Types - Schedule, Tumbling window, Storage Events',
          'Triggers with Parameters',
        ],
      },
      {
        title: 'Integration Runtime (IR)',
        topics: [
          'Azure AutoResolveIntegrationRuntime',
          'Azure Managed Virtual Network',
          'Self-Hosted',
          'Linked Self-Hosted',
        ],
      },
      {
        title: 'Source control',
        topics: [
          'Git configuration',
          'ARM Template - Export / Import',
          'Azure Devops Repos',
        ],
      },
      {
        title: 'Global parameters',
        topics: [],
      },
      {
        title: 'Credentials',
        topics: [],
      },
      {
        title: 'Monitoring ADF Jobs',
        topics: [],
      },
      {
        title: 'Alerts',
        topics: [],
      },
      {
        title: 'Send Failure Notifications using Logic Apps',
        topics: [],
      },
      {
        title: 'Data Flows',
        topics: [
          'What is Data Flow?',
          'Mapping Data Flow',
          'Data Flow Debug',
          'Transformations - Filter, Aggregate, Join, Conditional Split, Derived Column, Exists, Union, Lookup, Sort, GroupBy, Pivot, Unpivot, Flatten',
          'Validate Schema, Schema Drift',
          'Remove Duplicate Rows using Mapping Data Flows',
        ],
      },
      {
        title: 'Azure Devops & SDLC',
        topics: ['Repos', 'SDLC', 'Agile Methodology'],
      },
      {
        title: 'Interview Preparation',
        topics: ['ADF Interview Questions', 'ADF Resume Preparation', 'End TO End ADF Project'],
      },
    ],
  },
  {
    title: 'Azure Synapse',
    modules: [
      {
        title: 'Introduction & Overview',
        topics: [
          'Azure Synapse Analytics Overview',
          'Azure Synapse Analytics Architecture',
          'Create Azure Free Account for Synapse',
        ],
      },
      {
        title: 'Overview of pools in Synapse Analytics',
        topics: [
          'Dedicated SQL pools',
          'Serverless SQL pool',
          'Apache Spark pools',
          'Data Explorer pools',
        ],
      },
      {
        title: 'Using Azure Synapse Analytics to Query Data Lake',
        topics: [
          'Creating Azure Synapse Analytics Workspace',
          'Uploading Sample Data into Data Lake Storage',
          'Exploring Azure Synapse Workspace and Studio',
          'Querying a Data Lake Store using serverless SQL pools',
          'Creating a View for CSV Data with a Serverless SQL Pool',
        ],
      },
      {
        title: 'Azure Storage Account Integration',
        topics: [
          'Copy multiple files from blob to blob using wildcard file options',
          'Copy multiple folders from blob to blob using dataset parameters',
          'Get File Names from Folder Dynamically and copy latest file',
        ],
      },
      {
        title: 'Azure Synapse Triggers',
        topics: ['Schedule Trigger in Azure Synapse', 'Event Based Trigger in Azure Synapse'],
      },
      {
        title: 'Azure SQL Database integration',
        topics: [
          'Azure SQL Databases - Introduction',
          'Relational databases in Azure',
          'Copy data from SQL Database to ADLS Gen2',
          'Overwrite and Append Modes in Copy Activity',
          'Use Foreach loop activity to copy multiple Tables',
        ],
      },
      {
        title: 'Incremental Load',
        topics: [
          'Incremental Load or Delta load from SQL to blob Storage',
          'Multi Table Incremental Load or Delta load',
          'Incrementally copy new and changed files based on Last Modified Date',
        ],
      },
      {
        title: 'Logging and Notification',
        topics: [
          'Log Pipeline Executions to SQL Table',
          'Custom Email Notifications and Key Vault integration',
          'Send Error notification with logic app',
          'Use the Foreach loop activity with pipeline logs and notifications',
        ],
      },
      {
        title: 'Deep dive into Copy Activity',
        topics: [
          'Load data from on premise sql server to Azure Synapse',
          'Copy Data from sql server with polybase & Bulk Insert',
          'Copy Data from on-premise File System',
          'Loop through REST API copy data to ADLS Gen2',
        ],
      },
      {
        title: 'Data Flows Introduction',
        topics: [
          'Azure Data Flows Introduction',
          'Setup Integration Runtime for Data Flows',
          'Basics of SQL Joins for Azure Data Flows',
          'Joins in Azure DataFlows',
          'Join vs Lookup Transformation & Merge Functionality',
          'Select, Filter, Join, Union, Lookup transformations',
          'Window functions, Pivot, Unpivot, Alter rows transformations',
          'Removing Duplicates transformations',
        ],
      },
      {
        title: 'Spark Pool in Azure Synapse',
        topics: [
          'Spark Introduction and components',
          'Spark Architecture',
          'Create notebook and notebook options',
          'MSSparkUtils for file system',
          'MSSparkUtils for creating notebook parameters',
          'Magic commands and calling notebooks',
          'Configure keyvault in azure synapse notebook',
          'Connect to ADLSGen2 from synapse notebook',
          'Connect to Blob from synapse notebook',
          'Connect to Azure SQL Database from synapse notebook',
          'Connect to on premise SQL Server from synapse notebook',
          'Optimization while Reading and writing CSV files',
          'Reading and writing parquet, JSON, avro, orc, EXCEL files',
          'Create RDD and dataframes in synapse notebook',
          'When to use repartition and coalesce',
          'Joins and Broadcast Joins in Synapse Notebook',
          'Catalyst optimiser and skewness issue in spark',
          'Optimization techniques in pyspark',
          'Implementing SCD1 and SCD2 in Synapse Notebook',
          'Executing synapse notebooks from pipelines',
        ],
      },
      {
        title: 'Project',
        topics: ['End to End Data Migration using Synapse Analytics'],
      },
    ],
  },
  {
    title: 'Microsoft Fabric',
    modules: [
      {
        title: 'Introduction to Big Data',
        topics: [
          'What is Data?',
          'What is a Database?',
          'What is Big Data?',
          'Challenges of Big Data',
          'Why Traditional Databases Cannot Handle Big Data?',
        ],
      },
      {
        title: 'Introduction to Microsoft Fabric',
        topics: [
          'What is Microsoft Fabric?',
          'How to Enable Fabric in Your Organization?',
          'Fabric Workspace Structure',
          'Big Data Analytics with Microsoft Fabric',
          'Microsoft Fabric – A Unified Platform',
          'Advantages of Microsoft Fabric',
        ],
      },
      {
        title: 'Fabric Components',
        topics: [
          'OneLake',
          'Real-time Intelligence',
          'Data Factory',
          'Fabric Data Science',
          'Fabric Data Engineering',
          'Data Activator',
          'Fabric Data Warehouse',
          'Power BI',
        ],
      },
      {
        title: 'Fabric Account Creation',
        topics: [
          'Sign Up for Microsoft Fabric',
          'Activate Microsoft Fabric Trial',
          'Create and Manage Workspaces',
          'Workspace Configurations and Settings',
          'Manage Capacity Units',
        ],
      },
      {
        title: 'OneLake Concepts',
        topics: [
          'Unified Storage Layer',
          'Logical Data Organization',
          'Delta Tables & Open Data Formats',
          'Shortcuts – Virtual Data Access',
          'Integration with Microsoft Fabric Workloads',
          'Security & Access Control',
          'Performance & Cost Optimization',
        ],
      },
      {
        title: 'Data Factory in Microsoft Fabric',
        topics: [
          'Unified Data Integration Platform',
          'Pipeline Activities & Dataflows',
          'Connectivity & Data Ingestion',
          'Integration with OneLake & Fabric Workloads',
          'Data Transformation & Orchestration',
          'Debugging & Monitoring',
        ],
      },
      {
        title: 'Fabric Data Engineering – Lakehouse',
        topics: [
          'Difference Between Data Lake and Data Lakehouse',
          'Understanding the Fabric Lakehouse',
          'Lakehouse Architecture',
          'Creating a Lakehouse in Microsoft Fabric',
          'Exploring Options and Features in Lakehouse',
          'Uploading Files to the Lakehouse',
          'DevOps Repos and Deployment Pipelines',
        ],
      },
      {
        title: 'Fabric Data Engineering – Notebooks',
        topics: [
          'Creating and Using Notebooks',
          'Developing and Running Notebooks',
          'Using Python in Notebooks',
          'Notebook Utilities',
          'Notebook Visualizations',
          'Exploring Data in the Lakehouse',
          'Loading Data into the Lakehouse',
          'Notebook Source Control and Deployment',
          'Authoring and Running T-SQL in Notebooks',
        ],
      },
      {
        title: 'Fabric Data Engineering – Apache Spark',
        topics: [
          'In-Depth Architecture of Apache Spark',
          'Working with Data in a Spark DataFrame',
          'DataFrame Internal Execution',
          'Working with Data Using Spark SQL',
          'Transformations and Actions Using DataFrame API',
          'User-Defined Functions (UDFs) in Spark SQL',
          'Visualizing Data in a Spark Notebook',
          'Analyzing Data with Apache Spark',
        ],
      },
      {
        title: 'Fabric Data Engineering – Delta Lake Tables',
        topics: [
          'Introduction to Delta Lake',
          'Understanding Delta Lake',
          'Creating Delta Tables',
          'Working with Delta Tables in Spark',
          'Using Delta Tables with Streaming Data',
          'Implementing SCD Type 1 & Type 2',
          'Time Travel and Versioning in Delta Tables',
          'Implementing Medallion Architecture',
          'V-Order in Fabric',
        ],
      },
      {
        title: 'Fabric Data Warehouse',
        topics: [
          'Introduction to Data Warehousing',
          'Data Warehouse Fundamentals',
          'Data Warehouses in Microsoft Fabric',
          'Querying and Transforming Data',
          'Using SQL Endpoints in a Data Warehouse',
          'Preparing Data for Analysis and Reporting',
          'Securing and Monitoring Your Data Warehouse',
          'Copying Data from Lakehouse to Warehouse',
        ],
      },
      {
        title: 'Fabric Real-time Intelligence',
        topics: [
          'Getting and Processing Data in an Event Stream',
          'Ingesting Data into KQL Databases',
          'Storing Data in Eventhouse & KQL Databases',
          'Understanding KQL Databases and Tables',
          'Writing Queries with Kusto Query Language (KQL)',
        ],
      },
      {
        title: 'Activators in Fabric',
        topics: [
          'What are Activators in Fabric?',
          'Tracking Data Using Activators',
          'Creating Activator Objects and Rules',
          'Implementing Activators with EventStream',
        ],
      },
      {
        title: 'Power BI in Fabric',
        topics: [
          'Connecting Microsoft Fabric with Power BI',
          'Creating Dashboards and Reports',
          'Using Power BI Desktop and Cloud Services',
          'Integrating Power BI with Fabric',
          'OneLake Connections with Power BI',
          'Power BI with Lakehouse and Synapse',
        ],
      },
      {
        title: 'Azure DevOps – Repos',
        topics: [
          'What are DevOps Repos?',
          'Integrating Fabric Components with Repos',
          'Deployment Pipelines in Different Environments',
        ],
      },
      {
        title: 'SDLC and Agile Methodology',
        topics: [
          'Understanding Software Development Life Cycle (SDLC)',
          'Introduction to Agile Methodology',
          'Applying Agile Principles in Data Engineering',
        ],
      },
      {
        title: 'End-to-End Project',
        topics: [
          'Migrating from On-Premises to Cloud',
          'Data Ingestion Using Data Factory',
          'Data Processing Using Fabric Notebooks',
          'Scheduling Jobs in Fabric',
          'Monitoring Workloads in Fabric',
          'Implementing Reports Using Fabric',
        ],
      },
      {
        title: 'Career Preparation',
        topics: [
          'Resume Preparation',
          'Interview Guidelines',
          'Mock Interviews',
        ],
      },
    ],
  },
];
