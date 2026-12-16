GiftLink User Stories
1. Finish user stories
As a developer
I need to finish writing and organizing the user stories for the project
So that I have a clear, prioritized backlog to work from
Details and Assumptions
* Stories cover setup, backend, frontend, authentication and deployment
* Stories are tracked as GitHub issues with labels
Acceptance Criteria
gherkin
Given the project requirements
When I convert them into user stories
Then each story is a GitHub issue using the User Story template with a label
2. Initialize and populate MongoDB
As a developer
I need to initialize a MongoDB database and populate it with sample gifts
So that the backend has real data to serve through the API
Details and Assumptions
* The import script reads gifts.json
* Sixteen gift documents go into the gifts collection
Acceptance Criteria
gherkin
Given a running MongoDB instance
When I run the import script
Then the gifts collection holds 16 documents
3. Run skeleton application
As a developer
I need to run the provided skeleton backend and frontend
So that I have a working baseline to build on
Details and Assumptions
* Dependencies are installed with npm install
* Backend and frontend both start locally
Acceptance Criteria
gherkin
Given the cloned skeleton code
When I install dependencies and start both servers
Then both run without errors
4. Implement a landing page and navigation
As a visitor
I need a landing page with a navigation bar
So that I can understand GiftLink and move between pages easily
Details and Assumptions
* Landing page shows a title, tagline and Get Started button
* Navbar links to Home, Search, Login and Register
Acceptance Criteria
gherkin
Given I open the app
When the landing page loads
Then I see the title, a Get Started button and a working navigation bar
5. Add authentication components and logic
As a user
I need to register and log in securely
So that I can access my profile and manage my listings
Details and Assumptions
* Authentication uses JWT tokens
* Passwords are hashed before storage
Acceptance Criteria
gherkin
Given I am on the register or login page
When I submit valid credentials
Then I am authenticated and receive a token

Given I submit wrong credentials
When I try to log in
Then I see an error and stay logged out
6. Implement Gifts details page
As a user
I need to view the full details of a gift
So that I can decide whether I want it
Details and Assumptions
* Details come from the gift by id endpoint
* Page shows name, description, category, condition and comments
Acceptance Criteria
gherkin
Given I click a gift in the listings
When the details page loads
Then I see all the information for that gift
7. Implement a search component
As a user
I need to search and filter gifts
So that I can quickly find items that match what I want
Details and Assumptions
* Filters include name, category, condition and age
* Search calls the search endpoint
Acceptance Criteria
gherkin
Given I enter search criteria
When I submit the search
Then I see only matching gifts, or a no results message
8. Design and implement the comments feature
As a user
I need to leave comments on a gift
So that I can ask questions or show interest
Details and Assumptions
* Comments show the commenter name and time
* Comments are analyzed by the sentiment service
Acceptance Criteria
gherkin
Given I am on a gift details page
When I submit a comment
Then it is saved, shown and analyzed for sentiment
9. Containerize the services and applications
As a developer
I need to containerize the backend, frontend and sentiment services with Docker
So that they run the same way in every environment
Details and Assumptions
* Each service has its own Dockerfile
Acceptance Criteria
gherkin
Given the Dockerfiles
When I build and run the containers
Then each service starts successfully
10. Deploy backend and frontend
As a developer
I need to deploy the services to the cloud
So that the app is publicly available
Details and Assumptions
* Deployment is automated with GitHub Actions
Acceptance Criteria
gherkin
Given the containerized services
When the pipeline runs
Then the app is reachable at a public URL
11. Research authentication in React and Express
As a developer
I need to research authentication in React and Express
So that I can implement login safely
Details and Assumptions
* Label: technical debt
Acceptance Criteria
gherkin
Given the authentication requirements
When I finish the research
Then I have a documented approach to implement
