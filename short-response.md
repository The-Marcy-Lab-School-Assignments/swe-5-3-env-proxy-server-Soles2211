Short Response Questions
========================

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

* * *

Question 1:
-----------

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**Your answer here**:

It is unsafe to make requests to a third-party API directly from the frontend because you are giving the user code to run on their browser, therefore, your API key is exposed in both the sources and network tab. A malicious user can exploit this by taking your API key and using your request resources for APIs that charge you per request.

* * *

Question 2:
-----------

What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**Your answer here**:

The proxy server strategy is setting up your server as a middleman to send requests with API keys since a client has no visibility into server side code. It does this by storing the API key within the `.env` file as a key-value pair (`API_KEY="apikeyexample"`), and after installing the `dotenv` module to use environment variables in our server code, using the key with the `process.env` object.

* * *

Question 3:
-----------

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**Your answer here**:

An environment variable is a hidden variable that is stored on the host server, and is accessed through Node' s process.env object. We keep API keys in a `.env` file instead of directly in source code because the key is visible if published on GitHub. We add our `.env` to our `.gitignore` file to hide it from our GitHub repository. If the `.env` file is accidentally committed to GitHub, you expose all of your passwords, tokens, and keys, and they will be visible in the repo's history even if you delete it.

* * *