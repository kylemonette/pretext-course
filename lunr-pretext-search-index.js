var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "start_here",
  "level": "1",
  "url": "start_here.html",
  "type": "Preface",
  "number": "",
  "title": "Start Here",
  "body": " Start Here  This is a small sample course for math instructors who know latex and have never used PreTeXt . It is laid out like a real one, with a syllabus, lecture notes, worksheets, a mini-project, and an exam review.   Link to GitHub Repository   Click Here to access the entire GitHub repository that contains the source for this project.   Disclaimer  This course is not a complete PreTeXt tutorial. In my opinion, there is no point in rehashing the beautiful pretext documentation guide here. Rather, this course explains some nuances that I have learned while building my own course, and I hope it serves as a good launching point for you.  I am always happy to answer any questions, debug code, or offer advice! Upon request, I can share parts of my linear algebra course with you to provide some examples of how I exclusively used PreTeXt for a semester's worth of material.  In my opinion, the best way to get started is to dig into the code , learn the structure, and play around. The GitHub link above gives you access to the code that generates this project you are reading now. There are many other templates of courses as well; see . You may be able to find the author's GitHub account (hint: it's pretty easy with the URL of the site!) and then find their source code (or ask if they can share tidbits if it's private).   Notation  Throughout, I will refer to tags like <p> (which denote paragraphs) and attributes like component . The @ symbol is never typed. For example, <p component=\"ws1\"> is one implementation of this.    Choose Where to Work       Option  What you need  Good for    PreTeXt.Plus  A browser and an account. Nothing to install.  Trying PreTeXt today, or writing one document.    GitHub Codespaces  A browser and a GitHub account.  A full course like this one, without installing anything.    Your own computer  VS Code, the PreTeXt-tools extension, and the PreTeXt command-line tool.  A full course you will edit very often. This is what I use.    It is my understanding that students and faculty can get GitHub Pro for free. This allows you to have more storage in codespaces and increases your actions quota that is necessary for building PreTeXt documents, no matter the medium used. Nevertheless, you can do all the above for free.   NOTE WELL: When you deploy your course to a webpage, it is publicly accessible, though not searchable on the internet, so most likely the only people that find it are those with a direct link. However, you can ONLY set your GitHub repository to private and have a public webpage with a GitHub Pro account. That is, with only a free GitHub plan, your repository must be publicly available!! Unless you pay for Pro, DO NOT put anything in your repository that you want to keep private! This point alone might convince you that getting Pro is worth it!   Caution: As previously mentioned, compiling documents does use your action credits on GitHub. Unlike latex , I recommend you do not build (and especially deploy) documents that frequently because it will quickly consume your usage. A remedy is to use the live-preview feature from the CLI in VS-Code.  I will not repeat the setup steps, because Geoff Cox has already written them well. For PreTeXt.Plus, follow the self-paced tutorial in that workshop . For Codespaces or your own computer, follow its Level-Up Guide . This sample course has many files and its own settings, so use one of those last two for it.    Three Things to Try First     Open source\/main.ptx and change the title of the book.    Click the PreTeXt button at the bottom of the screen, and build and view the course. Or, in a terminal in the project, build the site and open it:   pretext build course  pretext view course     Look at , which is full of blanks. Then open publication\/publication.ptx , change sec12_space to sec12_sol , and build again. The blanks are now solutions.      "
},
{
  "id": "syllabus",
  "level": "1",
  "url": "syllabus.html",
  "type": "Handout",
  "number": "",
  "title": "Syllabus",
  "body": " Syllabus   Replace each entry with your own. A list with titles ( <dl> ) suits short facts, because students can scan it.     Course  Introduction to Linear Algebra, MATH 000, Section 1    Instructor  Your Name, you@example.edu    Office Hours  Days, times, and room. If these change often, link to a calendar instead of retyping them here.    Class Meetings  Days, times, and room    Textbook  Title of the Textbook , by its author    Course Site  The link you will give students. See .      Learning Outcomes  By the end of the course, students should be able to:  Write each outcome as a list item ( <li> ).  Start each one with a verb, such as solve , compute , or explain .  Let PreTeXt do the numbering, just as enumerate does.      Grades  A small table needs only <tabular> , <row> , and <cell> . Mark the top row with header=\"yes\" so that screen readers announce it as a heading.  Tables are a bit of a beast! I recommend using the Pretext Guide and sample article .    Category  Percent    Worksheets  20    Mini-projects  20    Two midterm exams  40    Final exam  20        Policies  Give each policy its own <paragraphs> element with a title, like this one. It is a light heading with no number, much like \\paragraph in latex . Most universities supply required wording for this part, and it pastes in as ordinary paragraphs.    Schedule  A schedule is the best place to use links. Each <xref> below points to another page of this course, and the link keeps working when you rename or move that page.       Week  Notes  Due    1      2      3      4  Review       Using page breaks  This page is a <handout> with <page> tags that specify where pages should be broken. If you do not use them, pages are broken where the code thinks is best (similar to latex ).  Page breaks are hidden on the screen. Only when clicking the printer icon at the top do they become apparent.  You may have content that overflows a <page> boundary. In that case, again, the software will do its best. My strong recommendation is you USE page breaks and do not overflow them.  See more information in the guide .   To link to any page, give that page an xml:id and point an <xref> at it. This is \\label and \\ref under different names:   <worksheet xml:id=\"worksheet_1\"> ... <\/worksheet> <xref ref=\"worksheet_1\" text=\"title\"\/>    Try It  Add a fifth week to the schedule that links to semester_handout . Then misspell the name on purpose and build again, so that you recognize the message when it happens by accident.    "
},
{
  "id": "how_built",
  "level": "1",
  "url": "how_built.html",
  "type": "Handout",
  "number": "",
  "title": "How This Course Is Built",
  "body": " How This Course Is Built   A latex course is often a folder of separate .tex files. A PreTeXt course is one project that builds into one website. You will edit only a few of its files.       File or folder  What it does  You will edit it    source\/notes\/ , source\/activities\/ , and the other source folders  Your writing, one file per page of the site  Daily    publication\/publication.ptx  Settings, including which solutions are showing  After most classes    source\/main.ptx  The list of pages, in order  When you add a page    assets\/  Pictures, downloads, and interactives  When you add one    source\/docinfo.ptx  Your macros and TikZ packages  Once, then rarely    project.ptx  The list of things you can build: website, PDF, LMS package  Almost never     Adding a Page    Copy source\/notes\/section-template.ptx or source\/activities\/activity-template.ptx and give the copy a new name.  Inside the copy, change the title and the xml:id . No two pages may share an xml:id .   Add one line to source\/main.ptx , where you want the page to appear:   <xi:include href=\".\/notes\/sec_1_4.ptx\"\/>    If you skip the last step, nothing breaks, but the page is not in the course. That is also how you write ahead without students seeing it.      What You Already Know, in PreTeXt  The math inside a formula is still latex . Everything around it changes from commands to tags.      latex  PreTeXt    A blank line between paragraphs  <p> ... <\/p> around each paragraph    $x^2$  <m>x^2<\/m>    \\[ ... \\]  <md> ... <\/md> , inside a paragraph    A line of align , ending in \\\\  <mrow> ... <\/mrow> inside <md>    & for alignment, and <  \\amp and \\lt    \\emph{word}  <em>word<\/em>    \\textbf{word}  <term> for a word being defined, <alert> for a warning    \\begin{definition}  <definition> , with a <statement> inside    \\label and \\ref  xml:id and <xref>    \\vspace{2in}  workspace=\"2in\"    \\newpage  <page> ... <\/page> around each printed page    \\input{file}  <xi:include>    For a longer list with a pattern to copy for each, keep Geoff Cox's PreTeXt Cheatsheet open while you write .    What Usually Goes Wrong    A tag is not closed. The build stops and names a line number. The mistake is on that line or somewhere above it.  A bare ampersand. In ordinary text, write &amp; . In math, write \\amp .  Text with no paragraph around it. If a sentence is missing from the page, check that it is inside <p> .  The VS Code extension underlines most of these as you type, which is the best reason to use it.    "
},
{
  "id": "converting",
  "level": "1",
  "url": "converting.html",
  "type": "Handout",
  "number": "",
  "title": "Bringing In Your Existing <span class=\"latex-logo\">L<span class=\"A\">a<\/span>T<span class=\"E\">e<\/span>X<\/span>",
  "body": " Bringing In Your Existing latex   No converter is perfect, but you do not have to retype your course. Expect the text and the math to come through well, and expect to redo the layout yourself.   If you read about pretext import  Older tutorials mention this command. It was experimental, and it was removed from the command-line tool in version 2.50.0, in August 2026 . Use one of the routes below instead.   Route 0: Using AI  Surely this is one of the first methods you thought of! And, the answer is yes: you can definitely using AI to convert latex to PreTeXt . The challenge is how your AI model will know the correct syntax, tags, attributes, and placement of code. You can tell it to look at the agents.md file on the PreTeXt GitHub repository for reference, which should work decently well, but don't expect this to be foolproof!  In fact, my recommendation especially if you are using PreTeXt for the first time is to use Option 1 below and then correct mistakes with AI if you are unsure.    Route 1: VS Code (RECOMMENDED)  Install the PreTeXt-tools extension , open the Command Palette, and type PreTeXt . Three commands matter:   Insert file as division of document  Converts a whole file, such as one old worksheet, and includes it at your cursor. This is the one to use when adding to a course like this.    Paste and Convert to PreTeXt  Converts whatever you just copied. It is handy for moving a few problems at a time.    Import from XXX  Turns a document into a new project of its own, and shows you a preview first.       Route 2: Pandoc (NOT recommended!)  Pandoc is a free document converter, and Oscar Levin maintains an add-on that teaches it to write PreTeXt . Install Pandoc, download the three .lua files from the project page into the folder with your .tex file, and run:   pandoc old-worksheet.tex -f pretext-latex-reader.lua -t pretext.lua -o new-worksheet.ptx   This route is worth the setup when you have a folder full of files to convert.      Route 3: PreTeXt.Plus  If you are not ready for a full project, PreTeXt.Plus lets you write in a latex -like style in the browser . You can export the project later and keep working on your own computer.    Before and After  Here is one problem from a latex worksheet:   \\item Consider the linear system \\begin{align*} x + y &= 3 \\\\ x - y &= 1. \\end{align*} \\begin{enumerate} \\item Solve the system. \\vspace{2in} \\item Check your answer. \\vspace{1in} \\end{enumerate}   And here it is after the cleanup:   <exercise> <introduction> <p> Consider the linear system <md> <mrow>x + y \\amp = 3<\/mrow> <mrow>x - y \\amp = 1.<\/mrow> <\/md> <\/p> <\/introduction> <task workspace=\"2in\"> <statement><p>Solve the system.<\/p><\/statement> <\/task> <task workspace=\"1in\"> <statement><p>Check your answer.<\/p><\/statement> <\/task> <\/exercise>    The workspace feature is VERY important, and is discussed later on!       Try It  Download this short latex worksheet , convert it by whichever route you like, and work through the list. Then do the same with the shortest worksheet you own. Start with something short, because the second one always goes faster.    "
},
{
  "id": "converting-3-2-6",
  "level": "2",
  "url": "converting.html#converting-3-2-6",
  "type": "Remark",
  "number": "1",
  "title": "",
  "body": " The workspace feature is VERY important, and is discussed later on!  "
},
{
  "id": "sec_1_1",
  "level": "1",
  "url": "sec_1_1.html",
  "type": "Handout",
  "number": "",
  "title": "Section 1.1: Linear Systems (After Class)",
  "body": " Section 1.1: Linear Systems (After Class)   These are guided notes the way students see them after class. Every solution is showing. The next section is the same kind of page before class.   Solution of a Linear System   A solution of a linear system is a list of numbers that makes every equation in the system true.     One Example, Two Versions   Solve the linear system     Adding the equations gives , so . Then , and the solution is .    How many solutions does this system have?   Exactly one, because the two lines cross at a single point.      Components and Workspace  The source of that example holds both versions at once. Each has a label, called a component :   <example> <statement> <p>Solve the linear system ... <\/p> <p component=\"sec11_space\" workspace=\"3in\"><\/p> <\/statement> <solution component=\"sec11_sol\"> <p>Adding the equations gives ... <\/p> <\/solution> <\/example>   One line in publication\/publication.ptx says which labels to show:   <version include=\"sec11_sol sec12_space ws1_sol\"\/>   Anything with a label that is not on the list is left out of the site. Anything with no label always appears, so most of your writing needs no label at all.  If you don't want to release an entire section at once, you can always use multiple components sec11a_sol , sec11b_sol , etc.    Try It  In the version list, change sec11_sol to sec11_space and rebuild. The solutions on the first page disappear. Click the printer icon to see the blanks, then change the list back.    What Usually Goes Wrong    Both versions show at once. Both labels are on the list, or the <version> line is missing. With no list, everything is shown.  Neither version shows. A label is misspelled in one of the two files. There is no warning for this.  A link stops working. An <xref> points at something that is currently hidden. Link to the example, not to its solution.  A curious student finds the solutions. Hidden solutions are not on the website, but they are still in your source files. If those are in a public GitHub repository, anyone can read them.  The full rules are in the PreTeXt Guide .    "
},
{
  "id": "def_solution",
  "level": "2",
  "url": "sec_1_1.html#def_solution",
  "type": "Definition",
  "number": "2",
  "title": "Solution of a Linear System.",
  "body": " Solution of a Linear System   A solution of a linear system is a list of numbers that makes every equation in the system true.   "
},
{
  "id": "ex_two_lines",
  "level": "2",
  "url": "sec_1_1.html#ex_two_lines",
  "type": "Example",
  "number": "3",
  "title": "One Example, Two Versions.",
  "body": " One Example, Two Versions   Solve the linear system     Adding the equations gives , so . Then , and the solution is .   "
},
{
  "id": "sec_1_2",
  "level": "1",
  "url": "sec_1_2.html",
  "type": "Handout",
  "number": "",
  "title": "Section 1.2: Graphs and Matrices (Before Class)",
  "body": " Section 1.2: Graphs and Matrices (Before Class)   These are guided notes the way students see them before class. On screen, a blank takes up no room, so the page may look unfinished. Click the printer icon beside the title to see it the way students will hold it.   Blank Axes That Become a Graph   Graph both equations, and label the point where the lines cross.     Blank coordinate axes, with x from negative 1 to 5 and y from negative 2 to 4.          A Blank Inside a Sentence   Write the system from the last example as an augmented matrix.   The numbers to the left of the bar are called the .     Three Kinds of Blanks     Open space  An empty paragraph with workspace .    A missing word  <fillin characters=\"15\"\/> draws a line about fifteen characters long.    A picture to finish  Two <image> elements, one with each label. Copy the finished picture, then delete the curves from the copy.       workspace can ONLY take in or cm units. And, it is the MINIMUM amount allotted; it may render as more space than prescribed. See the guide for more information.   For the graph above, the two pictures look like this in the source:   <image component=\"sec12_space\" width=\"55%\"> ... axes only ... <\/image> <image component=\"sec12_sol\" width=\"55%\"> ... axes and lines ... <\/image>   Keep the two widths equal, so the page does not shift when you release the solutions.      Try It    Open the print view and turn on Highlight workspace. The blanks are shaded, so you can judge their size without printing.  Change the 1.25in above the matrix to 3in , rebuild, and look again.  Release this section: change sec12_space to sec12_sol in the version list, and rebuild.      What Usually Goes Wrong    A page spills onto the next one. The blanks on one <page> add up to more than a sheet of paper. Shrink one, or start another <page> .  The picture does not appear. TikZ pictures are drawn by latex while you build. Look for a latex error in the build messages, fix it, and build again.  Both pictures appear. One of them is missing its component .  Two pictures share a label . Each <latex-image> needs its own, because the label becomes a file name.      "
},
{
  "id": "ex_graph",
  "level": "2",
  "url": "sec_1_2.html#ex_graph",
  "type": "Example",
  "number": "4",
  "title": "Blank Axes That Become a Graph.",
  "body": " Blank Axes That Become a Graph   Graph both equations, and label the point where the lines cross.     Blank coordinate axes, with x from negative 1 to 5 and y from negative 2 to 4.      "
},
{
  "id": "ex_matrix",
  "level": "2",
  "url": "sec_1_2.html#ex_matrix",
  "type": "Example",
  "number": "5",
  "title": "A Blank Inside a Sentence.",
  "body": " A Blank Inside a Sentence   Write the system from the last example as an augmented matrix.   The numbers to the left of the bar are called the .   "
},
{
  "id": "sec_1_2-3-2-3",
  "level": "2",
  "url": "sec_1_2.html#sec_1_2-3-2-3",
  "type": "Warning",
  "number": "6",
  "title": "",
  "body": "  workspace can ONLY take in or cm units. And, it is the MINIMUM amount allotted; it may render as more space than prescribed. See the guide for more information.  "
},
{
  "id": "sec_1_3",
  "level": "1",
  "url": "sec_1_3.html",
  "type": "Handout",
  "number": "",
  "title": "Section 1.3: Images and Interactives",
  "body": " Section 1.3: Images and Interactives   There are three ways to put a picture in your notes: use a file you have, draw it with TikZ, or make it interactive. Pick the simplest one that does the job.   A Picture You Already Have  Put the file in assets\/images , then name it in an <image> . A <figure> adds a caption, and gives you something to link to.   The surface   A saddle-shaped surface that rises along the x-axis and falls along the y-axis.     <figure xml:id=\"fig_surface\"> <caption>The surface <m>z = x^2 - y^2<\/m><\/caption> <image source=\"images\/surface.png\" width=\"50%\"> <shortdescription>A saddle-shaped surface that rises ... <\/shortdescription> <\/image> <\/figure>   The path starts inside assets , so do not write assets\/ in it. The <shortdescription> is read aloud to students who cannot see the picture. Say what a student should notice, in a sentence or so.      A Picture You Draw with TikZ  Your TikZ code pastes in nearly unchanged. To put pictures next to each other, or next to text, wrap them in <sidebyside> .    Two parallel lines that never meet.    The system , has no solution, because the lines are parallel.    <sidebyside widths=\"45% 45%\" valign=\"middle\"> <image> <shortdescription>Two parallel lines that never meet.<\/shortdescription> <latex-image label=\"parallel_lines\"> \\begin{tikzpicture} ... \\end{tikzpicture} <\/latex-image> <\/image> <p>The system ... has no solution ... <\/p> <\/sidebyside>   Packages and styles that every picture shares go in source\/docinfo.ptx . That is where courseaxes , the style behind each graph in this course, is defined. In TikZ code, a bare < or & must be written &lt; or &amp; .      An Interactive from GeoGebra  If someone has already made what you need, borrow it. Search the GeoGebra materials , open one, and copy the code at the end of its address. This one is used in the PreTeXt sample article .    <!-- from https:\/\/www.geogebra.org\/m\/KGn2d4Qd --> <interactive label=\"geogebra_example\" geogebra=\"KGn2d4Qd\" width=\"70%\" aspect=\"9:5\"> <shortdescription>A GeoGebra applet that ... <\/shortdescription> <\/interactive>   Desmos works the same way, with desmos in place of geogebra .      An Interactive You Write Yourself  JSXGraph draws interactive graphs from a short JavaScript file . Drag the slider to move the dashed line and watch the solution change.    <interactive label=\"two_lines\" platform=\"jsxgraph\" source=\"jsxgraph\/two_lines.js\" width=\"70%\" aspect=\"1:1\"> <shortdescription>The lines x plus y equals 3 and ... <\/shortdescription> <slate xml:id=\"two_lines_board\" surface=\"jsxboard\"\/> <\/interactive>   The code is in assets\/jsxgraph\/two_lines.js , with a comment on each step. You do not need to know JavaScript to change it.      What Happens on Paper  Paper cannot move, so a printout shows a still picture of the interactive. If you build to a PDF file, an image and a QR code is displayed with a link to the interactive. Note that this is not the same thing as clicking the printer icon at the top! PreTeXt makes both while you build, but the QR code needs a <baseurl> in the publication file to know where your site is.    Try It  In two_lines.js , change the first line from to . You will need to change 3 to 4 in the line itself, in the point, and in the text. Rebuild, and check that the point still sits where the lines cross.    What Usually Goes Wrong    The JSXGraph box is empty. The name inside initBoard must match the xml:id of the <slate> exactly.  The image is missing. Check the path, including capital letters. A name that works on your computer can fail on the web if the capitals differ.  The interactive is blank when you open the file directly. Use pretext view , not a double-click on the HTML file.      "
},
{
  "id": "fig_surface",
  "level": "2",
  "url": "sec_1_3.html#fig_surface",
  "type": "Figure",
  "number": "7",
  "title": "",
  "body": " The surface   A saddle-shaped surface that rises along the x-axis and falls along the y-axis.   "
},
{
  "id": "worksheet_1",
  "level": "1",
  "url": "worksheet_1.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 1: Your First Worksheet",
  "body": " Worksheet 1: Your First Worksheet    Instructions  Work in groups of two or three. Show your steps, and hand in one copy per person at the end of class.     Solve the linear system.     Adding the equations gives , so and .      Write a system of two equations that has no solution, and explain how you know.    One answer is and . The same two numbers cannot add to both and .       The Lines That Matter  The first page is what a student would get. This page is for you. A worksheet needs only three things:   <worksheet xml:id=\"worksheet_1\"> <title>Worksheet 1: Your First Worksheet<\/title> <page> <exercise workspace=\"2.5in\"> <statement><p> The question <\/p><\/statement> <solution component=\"ws1_sol\"><p> The solution <\/p><\/solution> <\/exercise> <\/page> <\/worksheet>     <page> is one sheet of paper. You decide where each sheet ends.  workspace is the room left under a question, in inches ( in ) or centimeters ( cm ).  There is no line here for a student's name. The publication file adds one to the top of every worksheet and handout:     <worksheet margin=\"0.75in\"> <first-page-header left=\"Linear Algebra\" right=\"Name: ____________\"\/> <running-header left=\"Linear Algebra\"\/> <\/worksheet>       Printing It  You do not need a PDF from latex . Click the printer icon beside the title, and the browser lays out the pages. I print from Chrome and tell students to do the same. The options in that view let you:  switch between letter and A4 paper;  hide or show hints, answers, and solutions (answers and solutions start out hidden, so a released worksheet still prints blank);  turn the headers and footers on or off;  highlight the workspace, to check your spacing.  To make an answer key, show the solutions and print again.    Try It    Change Linear Algebra in the publication file to the name of your course.  Add a third <exercise> to the first page, with workspace=\"1in\" .  Open the print view and see whether everything still fits on one sheet.      What Usually Goes Wrong    VS Code marks an error near <page> . Once a worksheet has one <page> , everything must be inside a <page> . Only an <introduction> , before the first one, may stay outside.  The workspace is missing. It appears only in print, not on the web page.  The workspace is the wrong size. Check the units. If you write 4 instead of 4in , PreTeXt uses two inches.  The last question is squeezed. Add up the workspaces. Letter paper with these margins has inches of height, and the questions need some of it.      "
},
{
  "id": "worksheet_1-2-2",
  "level": "2",
  "url": "worksheet_1.html#worksheet_1-2-2",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Solve the linear system.     Adding the equations gives , so and .   "
},
{
  "id": "worksheet_1-2-3",
  "level": "2",
  "url": "worksheet_1.html#worksheet_1-2-3",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Write a system of two equations that has no solution, and explain how you know.    One answer is and . The same two numbers cannot add to both and .   "
},
{
  "id": "worksheet_2",
  "level": "1",
  "url": "worksheet_2.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 2: Parts, Pictures, and Solutions Later",
  "body": " Worksheet 2: Parts, Pictures, and Solutions Later       Two lines that cross at the point (1, 2). One has slope 1 and the other has slope negative 1.    The graph shows a system of two linear equations. The solid line is .      Use the graph to find the solution.      Find an equation for the dashed line.       Let be a real number, and consider the system      How many solutions are there when ?      Find the solution when .        Questions with Parts  Each part is a <task> with its own workspace and its own solution. Whatever the parts share goes first, in an <introduction> .   <exercise> <introduction><p> Consider the system ... <\/p><\/introduction> <task workspace=\"1in\"> <statement><p> How many solutions ... <\/p><\/statement> <solution component=\"ws2_sol\"><p> Infinitely many ... <\/p><\/solution> <\/task> <task workspace=\"1.5in\"> ... <\/task> <\/exercise>   Do not type (a) or (b), because PreTeXt adds the letters. A <task> may hold more <task> s if a part has parts of its own.    A Picture Beside a Question  The first exercise puts its graph and its text in a <sidebyside> , inside the <introduction> . This saves a third of a page or so, which is often the difference between one sheet and two.      Releasing Solutions Later  The solutions to this worksheet are written, but you cannot see them on the site. Write them when you write the questions, and release them when you are ready. There are four ways to hold something back:      To hide  Do this    Solutions to one worksheet  Label them component=\"ws2_sol\" , and leave ws2_sol off the version list. This is what I use.    Solutions to every worksheet at once  Set solution=\"no\" on <exercise-worksheet> in the publication file.    A whole page of the site  Comment out its <xi:include> line in source\/main.ptx .    Solutions on one printed copy  Use the checkboxes in the print view. This changes only what you print. Students can still open the solutions on the site.      Try It    Add ws2_sol to the version list, rebuild, and find the solutions on the first page.  Add a third <task> to the second exercise, with a solution. Give the solution the same label as the others.      What Usually Goes Wrong    One solution shows before the rest. It has no component , so nothing is hiding it. Check this before every release.  There is far too much room. A workspace on an <exercise> is given to every part that does not set its own. Put it on each <task> instead.      "
},
{
  "id": "worksheet_2-2-1",
  "level": "2",
  "url": "worksheet_2.html#worksheet_2-2-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "    Two lines that cross at the point (1, 2). One has slope 1 and the other has slope negative 1.    The graph shows a system of two linear equations. The solid line is .      Use the graph to find the solution.      Find an equation for the dashed line.    "
},
{
  "id": "worksheet_2-2-2",
  "level": "2",
  "url": "worksheet_2.html#worksheet_2-2-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Let be a real number, and consider the system      How many solutions are there when ?      Find the solution when .    "
},
{
  "id": "project_1",
  "level": "1",
  "url": "project_1.html",
  "type": "Worksheet",
  "number": "",
  "title": "Mini-Project 1: A Long Assignment",
  "body": " Mini-Project 1: A Long Assignment   A cover page answers the questions students would otherwise email you about.     Due Date  Day, time, and where to submit    What to Submit  One PDF of your written work, and one MATLAB file    Template File  MATLAB template for Problem II    Total Points  50      Policies    State your rules on collaboration, calculators, and AI tools here.  Say whether work must be handwritten, and whether it must be on these pages.  Name the sections the project covers, with links: and .      For You: How the Cover Page Works  The facts at the top are a <dl> , as in . The template file is in assets\/matlab , and one <dataurl> makes the download link:   <dataurl source=\"matlab\/problem2_YOUR_LAST_NAME.m\">MATLAB template<\/dataurl>       Problem I: A Coffee Blend  A shop sells one coffee for $8 per pound and another for $12 per pound. It wants to mix them to make pounds of a blend that is worth $10 per pound. Let be the number of pounds of the first coffee, and let be the number of pounds of the second.     Write a system of two linear equations for and . Say what each equation means.      Solve the system. How much of each coffee should the shop use?        The shop now wants pounds of a blend worth dollars per pound. For which values of is this possible?     For You: Problems That Run Over Several Pages  Problem I started on the last page and ends here. The story is in a <paragraphs> element, and each question after it is an <exercise> of its own:   <page> <paragraphs> <title>Problem I: A Coffee Blend<\/title> <p> A shop sells ... <\/p> <\/paragraphs> <exercise workspace=\"2in\"> ... <\/exercise> <exercise workspace=\"3in\"> ... <\/exercise> <\/page> <page> <exercise workspace=\"4in\"> ... <\/exercise> <\/page>   An <exercise> cannot start in one <page> and end in another. That is why a long problem uses <paragraphs> and several exercises, instead of one exercise with many parts. If you would rather let the browser choose the breaks, write <page pages=\"multiple\"> and put the whole problem inside it.      Problem II: A Parabola Through Three Points  There is exactly one parabola through the points , , and . In this problem you will find it.   The points (1, 4), (2, 3), and (4, 13) plotted on a pair of axes.       Each point gives one linear equation in , , and . Write all three, and then write the augmented matrix.       MATLAB Part   Enter your system in the template file, solve it, and write the equation of the parabola here.      Check by hand that your parabola passes through all three points.     For You: Try It    Add a Problem III: one <paragraphs> with a short story, then two exercises on separate pages.  Add proj1_sol to the version list and check every solution. Then take it off again.      For You: What Usually Goes Wrong    Exercises keep counting. They are numbered straight through the project and do not start over with each problem. Write Exercise 4, not Problem II, number 1.  A <paragraphs> inside a <paragraphs> . This is not allowed. Close the first before you open the second.  The download link is broken. The path starts inside assets , just as it does for images.      "
},
{
  "id": "project_1-3-2",
  "level": "2",
  "url": "project_1.html#project_1-3-2",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Write a system of two linear equations for and . Say what each equation means.   "
},
{
  "id": "project_1-3-3",
  "level": "2",
  "url": "project_1.html#project_1-3-3",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Solve the system. How much of each coffee should the shop use?   "
},
{
  "id": "project_1-4-1",
  "level": "2",
  "url": "project_1.html#project_1-4-1",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  The shop now wants pounds of a blend worth dollars per pound. For which values of is this possible?   "
},
{
  "id": "project_1-5-2",
  "level": "2",
  "url": "project_1.html#project_1-5-2",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Each point gives one linear equation in , , and . Write all three, and then write the augmented matrix.   "
},
{
  "id": "project_1-6-1",
  "level": "2",
  "url": "project_1.html#project_1-6-1",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "MATLAB Part.",
  "body": " MATLAB Part   Enter your system in the template file, solve it, and write the equation of the parabola here.   "
},
{
  "id": "project_1-6-2",
  "level": "2",
  "url": "project_1.html#project_1-6-2",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Check by hand that your parabola passes through all three points.   "
},
{
  "id": "exam1_review",
  "level": "1",
  "url": "exam1_review.html",
  "type": "Worksheet",
  "number": "",
  "title": "Exam 1 Review",
  "body": " Exam 1 Review   Unlike the other worksheets, this one is meant for the screen. Students answer, check themselves, and open a solution when they are stuck.  There are many more kinds, including fill in the blank and putting the steps of a proof in order. The PreTeXt Guide lists them all .   True or False   A system of two linear equations in and can have exactly two solutions.    Picture two lines. In how many points can they meet?    False. Two lines meet at one point, at no points, or everywhere.     Multiple Choice   For which value of does this system have no solution?       Correct. The lines are parallel, but they are not the same line.     Compare the slopes of the two lines when .     Check the sign. What happens when you subtract twice the first equation from the second?     Subtracting twice the first equation from the second gives . This is impossible exactly when .     Matching   Match each augmented matrix to the solutions of its system.      Only     Only     Infinitely many solutions     No solution     Turn each row back into an equation. For example, a last row of says , so that system has no solution.     Show Your Work   Solve the linear system.     Multiply the second equation by , then add.         Twice the second equation is . Adding this to the first gives , so and .       The Lines That Matter  Each kind of question is an ordinary <exercise> with one extra piece. For true or false, say which is right on the <statement> :   <exercise label=\"review_true_false\"> <statement correct=\"no\"><p> A system of ... <\/p><\/statement> <feedback><p> Picture two lines ... <\/p><\/feedback> <solution><p> False. Two lines ... <\/p><\/solution> <\/exercise>   For multiple choice, list the choices and mark the correct one. With randomize=\"yes\" , students see them in different orders:   <choices randomize=\"yes\"> <choice correct=\"yes\"> <statement><p><m>h = 4<\/m><\/p><\/statement> <feedback><p> Correct. The lines are parallel ... <\/p><\/feedback> <\/choice> <choice> ... <\/choice> <\/choices>   For matching, write each correct pair together. The order numbers say how to shuffle the left side, so that the answers do not line up:   <cardsort> <match> <premise order=\"3\"> a matrix <\/premise> <response> its solutions <\/response> <\/match> <match> ... <\/match> <\/cardsort>       Hints, Answers, and Solutions  The last question has all three, and each opens with its own click. They must come in that order: <hint> , <answer> , <solution> . A good answer is short enough to check against, and a good solution shows the steps.  None of them has a component , so they are always available. If you would rather hold the solutions until the day before the exam, label them exam1_sol and follow .    Try It    Add a fourth choice to the multiple-choice question, with feedback that points out the mistake behind it.  Add a fifth pair to the matching question. Give its <premise> an order that no other pair uses.      "
},
{
  "id": "review_true_false",
  "level": "2",
  "url": "exam1_review.html#review_true_false",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "True or False.",
  "body": " True or False   A system of two linear equations in and can have exactly two solutions.    Picture two lines. In how many points can they meet?    False. Two lines meet at one point, at no points, or everywhere.   "
},
{
  "id": "review_multiple_choice",
  "level": "2",
  "url": "exam1_review.html#review_multiple_choice",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Multiple Choice.",
  "body": " Multiple Choice   For which value of does this system have no solution?       Correct. The lines are parallel, but they are not the same line.     Compare the slopes of the two lines when .     Check the sign. What happens when you subtract twice the first equation from the second?     Subtracting twice the first equation from the second gives . This is impossible exactly when .   "
},
{
  "id": "review_matching",
  "level": "2",
  "url": "exam1_review.html#review_matching",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Matching.",
  "body": " Matching   Match each augmented matrix to the solutions of its system.      Only     Only     Infinitely many solutions     No solution     Turn each row back into an equation. For example, a last row of says , so that system has no solution.   "
},
{
  "id": "exam1_review-2-6",
  "level": "2",
  "url": "exam1_review.html#exam1_review-2-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Show Your Work.",
  "body": " Show Your Work   Solve the linear system.     Multiply the second equation by , then add.         Twice the second equation is . Adding this to the first gives , so and .   "
},
{
  "id": "semester_handout",
  "level": "1",
  "url": "semester_handout.html",
  "type": "Handout",
  "number": "",
  "title": "Sharing and Updating",
  "body": " Sharing and Updating    The Weekly Routine  Once the course is set up, most weeks look like this:  Before class. Write the section with its solutions, and put its _space label on the version list. Print the blank copy, or let students print it.  After class. Change _space to _sol .  When a worksheet is due. Add its _sol label.   Build, look it over, and publish:   pretext build course  pretext view course  pretext deploy -u    The last command puts the site on GitHub Pages, which is free when your repository is public. The first time takes some setup, and the workshop has the steps with pictures  .    Three Ways to Share It         A link  An iframe in the LMS  A SCORM package    Where students read it  Your website  Looks like the LMS, but is your website  Inside the LMS    Private  No  No  Yes    When you make a change  Publish once  Publish once  Build and upload again    Moving around the course  Easy  Harder, unless opened in a new tab  A little clunky    My advice is to start with a link. You can always add one of the others later, from the same source.      Option 1: Give Students a Link  Post the address of your site in the LMS, and you are done. My students preferred this to the other two. They get the table of contents, the search box, and the whole window, and it works well on a phone.  Anyone with the address can read the site. This course sets visibility=\"unlisted\" in the publication file, which asks search engines not to list it. That is a request, not a lock, so do not publish anything that must stay private.    Option 2: Show Pages Inside the LMS  An iframe is a window in one web page that shows another. Students see your page inside Brightspace as if it was written there, although it still lives on your website. Whenever you publish a change, Brightspace shows it too.  Publish your site.  Open the page you want and click its Embed button, which copies a line of code. The button is there because this course sets embed-button=\"yes\" .  In Brightspace, create a page and use the editor's option to insert or embed code. Paste the line and save.  For more information, see .  Because the iframe is a smaller window in Brightspace, then unless you tell students to open it in a new tab it might be a slight annoyance to navigate through the pages. Rather than simply providing one iframe and using it for the whole course, an alternative is to embed multiple iframes for multiple resources. For example, you might embed the syllabus on one page on Brightspace, and then embed each week's material in separate pages as well. This means students will navigate through the actual pages on Brightspace rather than through the PreTeXt document structure itself. The former could be easier for students, but the latter requires more work on your part and, of course, the risk of embedding links becoming invalid if you make changes to the PreTeXt course structure during the semester. I'll let you decide which you would rather do.  My recommendation: do Option 1 above, or do Option 2 but provide one iframe for the course and tell students to open it in a new page.      Option 3: Upload a SCORM Package  SCORM is a standard format for course material that an LMS can open. PreTeXt puts the site into one .zip file, and you upload that file to the LMS. Nothing is on the public web, so only people enrolled in the course can see it.   pretext build course-scorm   Look for the .zip file in output\/course-scorm . In Brightspace, upload it as a SCORM package from the menu that adds content. You do not need to enable the grading capability through it. To make a separate package for each worksheet instead, build worksheets-scorm .   The cost is convenience. The package is a copy, so fixing one typo means building it and uploading it again. I personally do not recommend using this option for the above reasons.  One option that is NOT FREE is to use SCORM-Cloud . In summary, you upload a SCORM .zip to their server and they give you a black box file that goes onto Brightspace (as you would with the above instructions). To make changes at any time, simply update the file on SCORM-Cloud, and the black box object is updated automatically without need to interact with Brightspace at all. This ability to dynamically update the SCORM object that students see makes the updating process more efficient. However, there is a quota on how many students can access this black box at a time; I believe it is approximately 5. Unless you pay for more usage.    Try It  Publish the site, then add one worksheet to an empty LMS page both ways: as a link and as an iframe. Use the LMS's option to view the course as a student, and decide which you would rather use.    What Usually Goes Wrong    The site did not change. Building changes only your own copy. Students see nothing new until you publish, or until you upload the new package.  You see the old page after publishing. Wait a few minutes, then reload.  Solutions came out early. Read the version list before you publish. It is one line, and it tells you exactly what students will see.      "
},
{
  "id": "final_notes",
  "level": "1",
  "url": "final_notes.html",
  "type": "Chapter",
  "number": "",
  "title": "Random Bits of Advice",
  "body": " Random Bits of Advice   Viewing Output  When viewing the full document in your browser (via the PreTeXt tools option in VS-Code), open this link in a private (incognito) browser. Depending on your cookie settings, you may see leftovers from your last build.    Clean Output  Say you build a worksheet for the future and don't want to deploy it (i.e., make it available) quite yet. This means that you included it in your main.ptx file and then either removed that line or commented it out for later. This is fine, but there is a danger. If you now deploy the project as-is, that page is actually accessible even though it will not appear in the table of contents. A clever student may realize the pattern and try to access the URL with worksheet_10 successfully, despite it not being linked from anywhere, because the html page was built at one point and never cleared. To prevent this, use pretext build course --clean to remove all previously-built html files. Now, you can safely deploy the page as normal, and the html page for worksheet 10, say, that was previously there is now deleted. This never impacts your source .ptx files! When you are ready to publish this page, simply add it back to main.ptx , build again, and deploy.    Build, then Deploy  It is necessary to build the course first before deploying. If you make edits and do not build first, the project will deploy without these changes.   Upgrade and Update Often  You should be upgrading PreTeXt often. This can be done in the terminal via pretext upgrade for offline setups. Then, for every project, navigate to the main directory and run pretext update-project to tell the software to use the latest version for your course. Bugs are being fixed all the time, and new features are always being added, so this is important!   "
},
{
  "id": "next_things",
  "level": "1",
  "url": "next_things.html",
  "type": "Chapter",
  "number": "",
  "title": "Taking Things Further",
  "body": " Taking Things Further  Custom CSS  At this point, you may have noticed that the print-preview output looks different than the webpage version. There are no boxes around definitions or examples, there is a lack of color, and the warnings are highlighted in a strange manner.  If you know a little bit of CSS, you can modify this with a custom file to your liking. I have done this for my course. However, I don't exactly encourage you do it (at least right off). Especially in regards to the page break algorithm, there are many things that adding custom CSS can disrupt. If you have an idea of what you want, please let me know and I would be happy to help.   Custom XSL  Even more complicated than CSS are changes to the XSL. In a nutshell, this allows you to patch some templates in the native PreTeXt code. For example, one thing that I have done for my course is remove the section enumeration in the table of contents to display worksheets as Worksheet 1 instead of Section 2.1: Worksheet 1: . Not to be hypocritical, but this takes a great deal of care and should be done only after you have a lot of experience with PreTeXt !   "
},
{
  "id": "where_next",
  "level": "1",
  "url": "where_next.html",
  "type": "Section",
  "number": "",
  "title": "Where to Go Next",
  "body": " Where to Go Next  This course covers what I use every week. Everything else is explained somewhere below.   If You Want To...     See examples of other courses  There are many examples of other courses in the catalog that you can view.    Get set up for the first time  Use Geoff Cox's workshop . It covers PreTeXt.Plus and Codespaces, and it has practice projects to work through.    Try PreTeXt without installing anything  Use PreTeXt.Plus .    Remember how to write something  Check the workshop's cheatsheet first.    Find an example to copy  Search the annotated sample article . It uses nearly every feature and shows the source beside the result.    Look up the full rules for a tag or a setting  Use the PreTeXt Guide . It is long, so treat it as a reference and search it.    Convert a whole textbook  Read the Guide's page on converting from latex . For one worksheet, use .    Write accessible pictures and pages  Read the workshop's accessibility chapter , then the Guide's accessibility page .    Collect scores from interactive questions  Look at Runestone Academy , or at the Guide's page on WeBWorK .    See a full textbook with matching and other interactive questions  Browse Applied Precalculus on Runestone.    Ask a person  Post in the pretext-support group. The developers read it and answer beginners' questions.      "
},
{
  "id": "references",
  "level": "1",
  "url": "references.html",
  "type": "References",
  "number": "",
  "title": "Sources",
  "body": " Sources   The PreTeXt Guide . The official documentation. . Source: .  Geoff Cox, MAA 2026 PreTeXt Workshop . . Source: .   PreTeXt.Plus . An online editor for PreTeXt . .   The PreTeXt Sample Article, Annotated . .   The PreTeXt Guide: Versions . The rules for component and the version list. .   The PreTeXt Guide: Interactive Exercises . .   The PreTeXt Guide: HTML in an LMS . The source for the notes on iframes and SCORM. .  Oscar Levin, PreTeXt-tools , an extension for VS Code. .  Oscar Levin, Pandoc to PreTeXt . .   PreTeXt-CLI Changelog . What changed in each version of the command-line tool. .   JSXGraph . .   Runestone Academy . Hosts PreTeXt books and records student work. .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
