Autocomplete Search with Debounce + API + Caching

This single project will improve:

✅ Performance optimization

✅ Machine coding

✅ API handling

✅ Architecture thinking

🟢 Step 1: Basic UI

Input box

Dropdown suggestions

🟡 Step 2: Debounce (🔥 important)

Wait 300ms before API call

Avoid unnecessary calls

🔵 Step 3: API Integration

Fetch suggestions from API

Handle loading & error states

🔴 Step 4: Caching (🔥 senior-level)

Store previous results
If user types same query → return cached result

🟣 Step 5: Edge Cases

Empty input

Fast typing

API failure

No results

⚫ Step 6: Performance Optimization

Prevent unnecessary re-renders

Optimize dropdown rendering

🧠 Step 7: Clean Architecture

Custom hook → useSearch

Separate UI & logic

Reusable components

- API -`https://api.datamuse.com/sug?s=${query}`
