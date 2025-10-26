## UI Template

This is a template to try out different UI frameworks. It should remove the need to figure out
styling or html content.

### Requirements

In order for this to be valuable, each implementation should do the following

- Have at least 2 pages; a counter page and a todo page.

- Stick to the idioms of the target framework as much as possible. The goal is to learn how things are done in a certain framework or library space, not necessarily to get yet another TODO or counter to run

- Fetch real data dynamically from a source such as https://jsonplaceholder.typicode.com/

- Have unit tests. In the future, implementations should pass a shared set of end-to-end tests, but I'm just one guy.

### Test Spec

- User should be able to navigate to all pages
- Navigating to an invalid route should not cause the app to crash

#### Counter

- Increment button should increase the count
- Reset button the counter should reset the count
- Decrement button should decrease the count

#### Todos

These tests should mock the api call. Returning some kind of test data is fine

- If the api returns no data or fails, the app should not crash
- If the api is successful, the list of todos should be displayed
- If a todo is marked completed, the input should be checked
- A todo item's `completed` property should reflect its state in the UI
- Search should return all matching todos
- Todos should be filterable via the filter tabs
