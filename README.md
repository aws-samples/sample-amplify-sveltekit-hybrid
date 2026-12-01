# Deploy a marketing site built with SvelteKit to AWS Amplify

This sample is a marketing site built with SvelteKit 3 and Svelte 5 (static pages and server routes). It deploys to AWS Amplify. The site presents AnyCompany Retail, a fictional online store, with a page of daily deals and a contact form. The home, features, and about pages are static, and the deals page and the contact form render on the server for every request.

Deploy this app with only the `aws amplifygen3` commands in this README.

This sample is for learning and demonstration. It isn't meant for production use as is.

## Deploy

Requirements: the latest AWS CLI v2 and AWS credentials.

### Deploy to preview

To deploy this app to a preview environment in AWS, run this command from the repo root:

```bash
aws amplifygen3 deploy
```

The first run creates the app from `amplify.jsonc`. AWS Amplify runs `npm install` and `npm run build` and packages the output for you, so you don't need to build it first.

After the deploy, open the URL on the `Visit:` line that the command prints. Run the command again to deploy each change to preview.

### Deploy to production

When the preview works, deploy to production:

```bash
aws amplifygen3 deploy -e production
```

Production keeps serving its current version until you run this command.

## Develop locally

Run the site on your computer. You don't need an AWS account, and it costs nothing. You need Node.js 24 or later.

```bash
npm install
npm run dev
```

`npm run dev` starts the site at `http://localhost:5173`.

The contact form uses `novalidate`, so the errors you see come from the server (the form action), not from the browser.

## Roll back a deployment

AWS Amplify supports instant rollbacks. To roll back to the previous deployment, run:

```bash
aws amplifygen3 rollback --env production
```

To confirm the rollback, run `aws amplifygen3 deployment get --env production`. The `Deployment id` line shows the deployment that serves your site.

Nothing is rebuilt, so the rollback is instant.

For more detail, see [Promote a deployment](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-promote.html).

## Free tier

This app runs on the free Basic plan, which includes hosting. Amplify never bills you on Basic. The deals page and the contact form render on the server, so they also use the compute allowance.

Static pages and server routes cost differently. Each page shows a badge with its type:

| Route | Type | Badge | What happens on a request |
|---|---|---|---|
| `/` | Static | Static page | The CDN serves HTML prerendered at build time |
| `/features` | Static | Static page | The CDN serves HTML prerendered at build time |
| `/about` | Static | Static page | The CDN serves HTML prerendered at build time |
| `/deals` | Server | Rendered on the server | The server function renders the page |
| `/contact` | Server | Rendered on the server | The server function renders the page and runs the form action |

A static page uses the CDN and data transfer, with no compute. A server route also uses compute on every request. `/deals` sends `Cache-Control: no-store`, so the CDN never caches it and every visit runs the server function. Cost stays predictable because three of the five pages are static and the server routes call no external services and use no database.

For plans and limits, see [AWS Amplify pricing](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html).

## Clean up

To delete the app and its environments, run:

```bash
aws amplifygen3 app delete --app sample-amplify-sveltekit-hybrid --yes
```

This deletes the app's preview and production environments. You can't undo it.

The log groups under `/aws/amplifygen3/sample-amplify-sveltekit-hybrid/` in Amazon CloudWatch Logs are kept. Delete them when you no longer need them.

## Learn more

- [AWS Amplify](https://aws.amazon.com/amplify/)
- [AWS Amplify documentation](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

## Security

See [CONTRIBUTING](CONTRIBUTING.md#security-issue-notifications) for more information.

## License

This sample is licensed under the MIT-0 License. See the [LICENSE](LICENSE) file.
