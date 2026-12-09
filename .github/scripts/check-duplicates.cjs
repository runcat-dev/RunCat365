const DUPLICATE_LABEL = 'potential-duplicate';

module.exports = async ({ github, context }) => {
  const issue = context.payload.issue;
  const owner = context.repo.owner;
  const repo = context.repo.repo;
  const title = issue.title;

  const cleanTitle = title
    .replace(/[^\w\s]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleanTitle.split(/\s+/);

  if (cleanTitle.length < 10 || words.length < 3) {
    console.log("Title is too short or lacks context to search for duplicates. Skipping.");
    return;
  }

  const query = `repo:${owner}/${repo} is:issue ${cleanTitle}`;
  console.log(`Searching with hybrid query: "${query}"`);

  try {
    const response = await github.request('GET /search/issues', {
      q: query,
      search_type: 'hybrid',
      per_page: 6
    });

    console.log(`Executed search type: ${response.data.search_type || 'lexical'}`);

    const items = (response.data.items || [])
      .filter(item => item.number !== issue.number)
      .slice(0, 5);

    if (items.length > 0) {
      let commentBody = `### 🔍 Potential Duplicate Issues Found\n\n`;
      commentBody += `Hello @${issue.user.login},\n\n`;
      commentBody += `We found some existing issues that might cover a similar topic. Please review them to see if they already address your concern:\n\n`;

      for (const item of items) {
        const state = item.state === 'open' ? '🟢 Open' : '🔴 Closed';
        commentBody += `- [Issue #${item.number}](${item.html_url}) - *${item.title}* (${state})\n`;
      }

      commentBody += `\n---\n`;
      commentBody += `*This is an automated check. Maintainers will review this issue and decide whether to close it as a duplicate or keep it open.*`;

      await Promise.all([
        github.rest.issues.createComment({
          owner: owner,
          repo: repo,
          issue_number: issue.number,
          body: commentBody
        }),
        github.rest.issues.addLabels({
          owner: owner,
          repo: repo,
          issue_number: issue.number,
          labels: [DUPLICATE_LABEL]
        })
      ]);

      console.log(`Found ${items.length} potential duplicates, commented, and added "${DUPLICATE_LABEL}" label.`);
    } else {
      console.log("No potential duplicates found.");
    }
  } catch (error) {
    console.error("Error searching for duplicates:", error);
  }
};
