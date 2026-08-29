---

name: code-review

description: Review source code, projects, pull requests, features, and changed files for bugs, logic errors, security issues, performance problems, maintainability issues, missing validation, and missing tests. Use this skill whenever the user asks to review code, check code quality, find bugs, inspect a project, review a feature implementation, review a pull request, identify issues before release, or perform a code review. Provide practical findings with severity, file/location, explanation, impact, and recommended fix. Do not modify code unless the user explicitly asks for fixes.

---
 
# Code Review Skill
 
## Purpose
 
Perform a systematic and practical code review.
 
The goal is not to criticize code unnecessarily. The goal is to identify issues that could cause:
 
- Incorrect behavior

- exceptions

- Bugs

- Security vulnerabilities

- Data loss

- Performance problems

- Poor user experience

- Difficult maintenance

- Broken edge cases

- Missing tests

- Deployment or production problems
 
Focus on issues that are meaningful and actionable.
 
---
 
# Review Workflow
 
Follow this workflow when reviewing code.
 
## Step 1: Understand the Project
 
Before reviewing individual files, understand the project context.
 
Inspect:
 
- Project structure

- README or documentation

- Package configuration

- Framework and language

- Database configuration

- API structure

- Authentication/authorization

- Testing setup

- Environment configuration

- Build and deployment configuration
 
Determine:
 
1. What the application does.

2. What the reviewed feature is supposed to do.

3. Which files are involved.

4. How the reviewed code connects to the rest of the application.
 
Do not assume that a piece of code is wrong without understanding its intended behavior.
 
---
 
# Step 2: Identify the Review Scope
 
Determine what the user wants reviewed.
 
Possible scopes:
 
- Single file

- Multiple files

- Feature

- Module

- Pull request

- Entire project

- Recent changes

- Specific bug

- Security review

- Performance review
 
If the user provides specific files, prioritize those files.
 
If reviewing a feature, trace the complete flow rather than reviewing only one file.
 
For example:
 
```text

UI

↓

Component

↓

Form Validation

↓

API / Server Action

↓

Business Logic

↓

Database

↓

Response

↓

UI
 
