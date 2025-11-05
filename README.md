🧘‍♀️ Morning Exercise: useRef Practice
This was a quick React warm-up to explore  alongside  and . The goal was to build a simple message tracker using an uncontrolled input and a persistent message history.
🛠 Setup
• 	Bootstrapped with 
• 	Used functional components and React hooks
🧵 Hooks Used
• 	 to manage the current message
• 	 for:
• 	: accessing the input’s current value
• 	: storing a persistent array of past messages
• 	 to:
• 	Clear the input after each message update
• 	Push non-empty messages into the history
🧩 Logic Overview
• 	The input is uncontrolled, managed via 
• 	On button click:
• 	Grab the input value via 
• 	Update the  state
• 	When  changes:
• 	Clear the input
• 	Push the new message into  (if not empty)
• 	Render:
• 	Current message under “Last Message”
• 	All previous messages under “Message History”
🖼️ Why useRef?
This exercise was a great way to practice:
• 	Managing DOM elements directly
• 	Persisting data across renders without triggering re-renders
• 	Keeping logic modular and expressive
