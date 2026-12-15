![Link Aggregator: The front page, with links ranked by votes and age. Each row shows the domain, the author, the age and the comment count.](.github/link-aggregator.png)

# Link Aggregator

An open source link aggregator for a community of programmers, with ranked links, upvotes, nested comment threads and user profiles. Use the link aggregator as it is, or ask an AI agent such as Claude Code for each change your community needs.

**[Run the link aggregator on your machine](https://elements.dev/apps/link-aggregator)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Ranked front page.** The top page lists links by votes and age. A background job recomputes the order every five minutes.
- **New and weekly lists.** The new page lists the latest posts first. The week page lists the top posts of the last seven days.
- **Link and text posts.** A member submits a title with a link, a text, or both. A post without a link opens its own text page.
- **Upvotes.** A signed-in member upvotes a post or a comment, and takes the vote back with a second click. Every open page shows the new count.
- **Nested comments.** Members reply to a post and to each other's comments, several levels deep. Each comment thread collapses with one click.
- **Profiles and email.** Each member has a profile with karma, submissions and comments. A member gets an email when someone replies to a comment or post.

## Elements

You continue building the link aggregator with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This link aggregator is built with these parts of Elements:

- **Live tables.** Posts, comments and votes update on every open page when a member posts, replies or votes.
- **Sign-in and sessions.** Members sign up and sign in with a username and password, and the session decides who can vote and comment.
- **Jobs and cron.** A cron schedule runs the ranking job every five minutes, and a background job sends each reply email.
- **Email.** The reply email tells a member who answered and links to the thread.
- **Migrations.** SQL files define the tables and the sample posts, votes and comments, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
