## SERVER (MCP)
I connect the filesystem mcp server to be able to read through the project and find files when asked. I allowed only read-only tools from the mcp server so no changes could be made to files.

## SKILL
I added a skill for creating new routes or making changes to exisiting routes. The description inlucdes 'a new endpoint' so that claude can see that skill and use it when looking to add a new route to the project.

## Command
I added a command that looks for changes within the working project. It makes worth a shortcut because claude can look through the entire project for changed/staged and recently committed files, thus showing what has recently changed.

## Hook
I added a hook for formatting js files after they are editted so that all js files created/editted within this project can be formatted using this hook. Thus keeping all the formatting uniform throughout the project.

## Headless run
I ran the command to list all directories within this project headless, using the --allowedTools only parameter so that claude could only use that tool that is part of the allowed permissions within the configuration for the mcp tools.