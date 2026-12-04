## SERVER (MCP)
I connect the filesystem mcp server to be able to read through the project and find files when asked. I allowed only read-only tools from the mcp server so no changes could be made to files. The specific tools allowed in the permissions.allow section are as follows
      "mcp__filesystem__read_file",
      "mcp__filesystem__read_text_file",
      "mcp__filesystem__read_media_file",
      "mcp__filesystem__read_multiple_files",
      "mcp__filesystem__list_directory",
      "mcp__filesystem__list_directory_with_sizes",
      "mcp__filesystem__directory_tree",
      "mcp__filesystem__search_files",
      "mcp__filesystem__get_file_info",
      "mcp__filesystem__list_allowed_directories"

## SKILL
I added a skill for creating new routes or making changes to exisiting routes. The description inlucdes 'a new endpoint' so that claude can see that skill and use it when looking to add a new route to the project. The skills triggering criteria is when a user states that they want to 'create a new endpoint or route'.

## Command
I added a command that looks for changes within the working project. It makes worth a shortcut because claude can look through the entire project for changed/staged and recently committed files, thus showing what has recently changed.

## Hook
I added a hook for checking if comments were added to newly added files or edited files. The hooks is called commentHook. This will write back to claude stating if the files newly written/editied have correct comments within them.

## Headless run
I ran the command to list all directories within this project headless, using the --allowedTools only parameter so that claude could only use that tool that is part of the allowed permissions within the configuration for the mcp tools. The --allowedTools parameter was used when calling list_directory_with_sizes so that only a specific tool was used from the allowed list of mcp tools.