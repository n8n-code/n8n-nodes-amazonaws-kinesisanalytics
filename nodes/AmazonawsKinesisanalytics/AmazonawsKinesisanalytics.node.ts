import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsKinesisanalytics implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Kinesisanalytics',
		name: 'N8nDevAmazonawsKinesisanalytics',
		icon: { light: 'file:./amazonaws-kinesisanalytics.png', dark: 'file:./amazonaws-kinesisanalytics.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon Kinesis Analytics v1 API supports SQL applications.',
		defaults: { name: 'Amazonaws Kinesisanalytics' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsKinesisanalyticsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
