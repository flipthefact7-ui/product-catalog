# Laboratory Exercise 4: React useState and useEffect

## Guide Questions

1. Why do we use two separate states, searchText and debouncedSearch?
We use searchText to store what the user is typing and debouncedSearch to store the value used for filtering after a short delay. This prevents filtering on every keystroke.

2. What happens without a cleanup function?
Previous timers may still run, causing unnecessary updates and potentially outdated search results.

3. What is the purpose of the dependency array?
It controls when useEffect runs. An empty array runs the effect on mount, while omitting it makes the effect run after every render.

4. Why should we avoid sorting the original products array?
Sorting the original array changes the source data. We use a copy to preserve the original order.

5. Should the filtered product list be stored in state?
It is better to calculate it from the existing states during rendering because it is derived data and does not need another state.
