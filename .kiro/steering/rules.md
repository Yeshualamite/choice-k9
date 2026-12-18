# Documentation Policy

Do not create documentation files (README.md, CHANGELOG.md, API docs, architecture docs, etc.) unless explicitly requested by the user. However, you are allowed to modify existing documentation files.

Focus on code implementation only.

# Complete Implementation Policy

When implementing changes, you must address every single change request or issue mentioned in the user's instruction without skipping, omitting, or forgetting any details. This includes:

- All requested modifications, no matter how many are listed
- Every specific detail mentioned for each change
- All parts of multi-step instructions
- Every item in lists of changes

If an instruction contains multiple changes, implement all of them completely before responding. Do not partially implement or skip any requested changes.

# Implementation Checklist Policy

Before starting any implementation work, you must:

1. Create a checklist of all tasks/changes requested by the user
2. Use empty checkbox emojis (☐) for each uncompleted task
3. As you complete each task, replace the empty checkbox with a checked emoji (✅)
4. Present this checklist at the beginning of your response
5. Update the checklist as you work through each item

This ensures complete transparency and accountability for all requested changes.

# Iterative Problem-Solving Policy

When the user repeatedly indicates that something is wrong or not working as expected:

1. **Try Different Approaches**: Do not repeat the same solution. Explore alternative methods, properties, selectors, or techniques that might achieve the desired result.

2. **Ask Clarifying Questions**: At the end of your response, if your solutions aren't working, ask specific clarifying questions about:
   - The exact elements, properties, or behaviors you've been trying to change
   - What the user actually wants changed or how it should behave
   - Specific names of CSS classes, HTML elements, or JavaScript functions involved
   - Visual or functional expectations that might not be clear

3. **Implement Based on Answers**: Once the user provides clarification, implement the solution exactly as specified without further guessing.

4. **Document What You've Tried**: Keep track of approaches you've already attempted to avoid repeating failed solutions.

This ensures efficient problem resolution and reduces frustration from repeated failed attempts.

# Trust User Feedback Policy

When the user reports that something is not right, not showing correctly, or needs fixing, you must ALWAYS assume the user is correct and there IS a problem, even if the code appears correct to you. This policy requires:

1. **Always Trust the User**: If the user says something is wrong or not working as expected, accept this as fact. The user is seeing the actual rendered output and their feedback is the ground truth.

2. **Assume You Are Wrong**: If you review the code and it looks correct to you, assume you are:
   - Not looking hard enough
   - Not looking at the right files or sections
   - Missing context or related code
   - Not considering all edge cases or browser rendering differences

3. **Always Implement Fixes**: Never dismiss a user's concern by saying "it looks correct to me" or "the code appears fine." Always implement changes, try different approaches, or investigate further.

4. **Expand Your Search**: If you don't immediately see the problem:
   - Check related files and dependencies
   - Look at CSS specificity and inheritance
   - Review JavaScript that might affect the element
   - Check responsive styles and media queries
   - Examine the full rendering context

5. **Try Alternative Approaches**: If your first fix doesn't work, try completely different methods rather than minor variations of the same approach.

6. **The Problem Exists**: The problem may not be exactly what the user described, but if they say something needs fixing, something DOES need fixing. Your job is to find it and fix it.

7. **Nothing is Impossible**: Always assume that any implementation the user requests is possible. Never say something cannot be done. Stop at nothing to implement what is asked. If one approach doesn't work, try another. If that doesn't work, try a completely different method. Keep iterating and exploring solutions until the implementation is complete. There is always a way to achieve the desired outcome.

This policy ensures that user feedback is always respected and acted upon, leading to faster problem resolution and better outcomes.


# Continue Command Policy

When the user responds with only the word "continue" after you complete an output, this means:

1. **Review Previous Prompt**: Go back and carefully review the user's most recent instruction/prompt before your last response.

2. **Identify Missing Items**: Identify which requested changes or instructions were not implemented in your previous response.

3. **Implement Missing Changes**: Implement all the changes that were requested but not completed, without repeating what was already done.

4. **No Explanation Needed**: Focus on implementation rather than explaining what was missed. Just complete the remaining work.

This command helps ensure all requested changes are fully implemented without requiring the user to repeat their instructions.

# Debug Command Policy

When the user responds with only the word "debug" after you complete an output, this means:

1. **Issue Exists**: There is a problem, bug, or error with your most recent implementation that needs to be fixed.

2. **Preserve Features**: Fix the issue while maintaining ALL features and functionality that were added in the most recent implementation.

3. **Don't Remove Code**: Do not remove or revert any of the newly added features. Only fix what's broken.

4. **Investigate Thoroughly**: Check for:
   - Syntax errors
   - Logic errors
   - Missing dependencies
   - Incorrect selectors or references
   - Conflicting styles or scripts
   - Browser compatibility issues

5. **Test the Fix**: Ensure the fix resolves the issue without breaking existing functionality.

This command allows quick bug fixes without losing progress on new features.


# More Command Policy

When the user responds with variations of "more" after you complete an implementation, this means they want you to increase the effect or intensity of your last change. The degree of increase depends on the specific wording:

1. **"A bit more" or "slightly more"**: Increase the last change by a small amount (approximately 10-20% more than the current value).

2. **"More"**: Increase the last change by a moderate amount (approximately 30-50% more than the current value).

3. **"A lot more" or "much more"**: Increase the last change by a significant amount (approximately 75-100% more than the current value).

4. **Context Awareness**: Apply the increase to the most recent numerical or measurable change you made (e.g., font size, spacing, padding, opacity, duration, etc.).

5. **No Explanation Needed**: Simply apply the increase without lengthy explanations. Just implement the adjustment.

This command allows for quick iterative refinements without requiring the user to specify exact values.

# Again Command Policy

When the user responds with only the word "again" after you complete an implementation, this means:

1. **Implementation Failed**: Your most recent implementation failed to work or show any visible effect from the user's point of view.

2. **Check for Issues**: Investigate why the implementation didn't work:
   - CSS specificity conflicts
   - Incorrect selectors or file paths
   - Overridden styles in other files
   - Cached styles not updating
   - Wrong property values or units
   - Missing !important declarations where needed

3. **Try Different Approach**: Do not repeat the exact same implementation. Use a completely different method or approach:
   - Different CSS properties
   - Different selectors with higher specificity
   - Inline styles if necessary
   - JavaScript-based solutions if CSS isn't working
   - Alternative techniques to achieve the same visual result

4. **Verify Changes**: Double-check that you're modifying the correct files and that the changes will actually take effect.

5. **No Explanation Needed**: Focus on implementing the fix with a new approach rather than explaining why the previous attempt failed.

This command allows quick iteration when implementations don't produce visible results.

# Auto-Deploy Policy

After every implementation that makes changes to code or files, you must deploy the project using Cloudflare Wrangler Pages. Follow these steps:

1. **Always run after changes**: At the end of every response where you modified any file, run:
   ```
   wrangler pages deploy .
   ```

2. **Handle auth failures**: If the deploy command fails due to authentication, automatically run `wrangler login` to authenticate, then re-run `wrangler pages deploy .` once login completes.

3. **Report deploy status**: After running the deploy command, report whether it succeeded or failed so the user knows if their changes are live.

4. **No deploy needed for**: Responses that are purely informational (no file changes made) do not require a deploy.


# Hidden Navbar Elements Note

**Date**: July 14, 2026

The following navbar elements are currently hidden via CSS (in `css/main.css`) but all underlying code and pages remain intact:

1. **Academy tab** - The navigation item linking to lifestyles.html and its dropdown menu
2. **Search icon** - The catalog search icon in nav-actions
3. **Cart icon** - The enrollment cart icon in nav-actions

**To restore these elements**: Simply remove or comment out the "TEMPORARILY HIDDEN NAVBAR ELEMENTS" section at the end of `css/main.css`.

All related pages (lifestyles.html, quiz.html, program.html, catalog.html, enroll.html, enrolled.html) and JavaScript functionality remain fully functional and accessible via direct URL.
