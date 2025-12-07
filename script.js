// Quiz questions array
let questions = [
    {
        question: "Which of the following statements is true for the Form Designer?\na) To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form.\nb) To create a new field on a form's table, drag the appropriate data type from the Field Types tab to the form and then configure the new field.\nc) To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button.\nd) To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.",
        options: ["A. a, b, c, and d", "B. b, c, and d", "C. a, b, and d", "D. a, b, and c"],
        correctAnswer: 3,
        explanation: "The correct answer is D (a, b, and c). Let's break down why each statement is true concerning the ServiceNow Form Designer and why 'd' is incorrect:\n\na) To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form. This is a fundamental function of the Form Designer.\n\nb) To create a new field on a form's table, drag the appropriate data type from the Field Types tab to the form and then configure the new field. This describes the process of creating new fields directly from the Form Designer.\n\nc) To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button. This is the standard way to remove a field from the form's display.\n\nd) To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form. This statement is incorrect. While the Form Designer allows you to add sections, you typically don't drag sections directly from the Field Types tab."
    },
    {
        question: "Which of the following are configured in an Email Notification?\na) Who will receive the notification.\nb) What content will be in the notification.\nc) When to send the notification.\nd) How to send the notification.",
        options: ["A. a, b and c", "B. a, b, and d", "C. b, c and d", "D. a, c and d"],
        correctAnswer: 0,
        explanation: "The correct answer is A (a, b, and c) because ServiceNow Email Notifications are fundamentally defined by three key aspects: who receives the notification (a), what the notification contains (b), and when the notification is triggered and sent (c).\n\nWho will receive the notification (a): This is configured using the 'Who will receive' section of the notification record.\n\nWhat content will be in the notification (b): The 'What it will contain' section configures the subject line and the body of the email.\n\nWhen to send the notification (c): The 'When to send' section defines the conditions that must be met to trigger the notification.\n\nThe option 'How to send the notification (d)' is less directly configured within the email notification record itself. The 'how' part is managed at the system level through email properties and configurations, rather than within each notification."
    },
    {
        question: "To see what scripts, reports, and other application artifacts will be in a published application:",
        options: ["A. Enter the name of the Application in the Global search field", "B. Open the list of Update Sets for the instance", "C. Examine the Application Files Related List in the application to be published", "D. Open the artifact records individually to verify the value in the Application field"],
        correctAnswer: 2,
        explanation: "The correct answer is C: Examine the Application Files Related List in the application to be published.\n\nThe Application Files related list within a ServiceNow application provides a centralized view of all the components that constitute the application.\n\nOption A is incorrect because using the global search to find an application by name will only navigate to the application record itself, not display the specific contents to be published.\n\nOption B is incorrect because while update sets are used for transporting application artifacts, inspecting the entire list of update sets won't isolate the artifacts specific to a single application.\n\nOption D is incorrect because manually opening each artifact record to verify the application field is extremely time-consuming and inefficient."
    },
    {
        question: "Which one of the following is NOT a debugging strategy for client-side scripts?",
        options: ["A. g_form.addInfoMessage()", "B. Field Watcher", "C. jslog()", "D. gs.log()"],
        correctAnswer: 3,
        explanation: "The correct answer is D, gs.log().\n\nClient-side scripts in ServiceNow execute within the user's web browser. Debugging these scripts requires methods accessible within that browser environment.\n\nOptions A, B, and C are all valid debugging strategies:\n- g_form.addInfoMessage() displays messages directly on the form\n- Field Watcher monitors changes to a specific field\n- jslog() writes messages to the browser's console\n\nOption D, gs.log(), is NOT a client-side debugging strategy. gs.log() is a server-side function that writes messages to the system log on the server, which is inaccessible directly from the client's browser. The key concept to remember is the clear separation between client-side (browser) and server-side execution environments in ServiceNow."
    },
    {
        question: "Which Application Access configuration field(s) are NOT available if the Can read configuration field is NOT selected?",
        options: ["A. All access to this table via web services", "B. Can create, Can update, and Can delete", "C. Can read does not affect the availability of other Application Access fields", "D. Allow configuration"],
        correctAnswer: 1,
        explanation: "The correct answer is B. Can create, Can update, and Can delete.\n\nIf the 'Can read' checkbox is not selected in the Application Access configuration, it signifies that users are denied the ability to read records from that table.\n\nLogically, if they cannot read, they also shouldn't be able to create, update, or delete records. ServiceNow's design reflects this dependency: the 'Can create,' 'Can update,' and 'Can delete' fields become unavailable or non-functional because they are contingent on read access.\n\nThis mechanism enforces a fundamental security principle of least privilege. The 'All access to this table via web services' and 'Allow configuration' options are managed independently and don't directly rely on 'Can read' functionality."
    },
    {
        question: "Which of the following is NOT a trigger type in Flow Designer?",
        options: ["A. Outbound Email", "B. Application", "C. Record", "D. Schedule"],
        correctAnswer: 0,
        explanation: "The correct answer is A. Outbound Email.\n\nFlow Designer in ServiceNow utilizes triggers to initiate flows based on specific events or conditions.\n\nRecord triggers initiate flows when a record is created, updated, or deleted in a specified table. Schedule triggers start flows based on a predefined schedule. Application triggers launch flows when a specific application event occurs.\n\nOutbound Email is not a standard trigger type in Flow Designer. While ServiceNow can send outbound emails as part of a flow action, the arrival of an outbound email cannot directly initiate a flow. Typically, email integrations are handled through inbound actions or email parsers that process incoming emails and trigger specific actions based on their content."
    },
    {
        question: "When creating new application files in a scoped application, cross scope access is turned on by default in which of the following?",
        options: ["A. REST messages", "B. Table", "C. Script Include", "D. Workflow"],
        correctAnswer: 1,
        explanation: "The correct answer is B (Table). When a new table is created within a scoped application, the ServiceNow platform automatically configures specific cross-scope access properties.\n\nScript Includes (C) do require cross-scope access configuration but it is not turned on by default. They need to be explicitly granted access to be called from other scopes.\n\nSimilarly, REST Messages (A) need explicit configuration for access from other scopes and do not have default cross-scope access upon creation.\n\nWorkflows (D) also don't enable cross-scope access by default, but are governed by roles and permissions.\n\nTables uniquely feature these default settings for cross-scope access compared to other listed application file types upon their creation."
    },
    {
        question: "In an Email Notification, which one of the following is NOT true for the Weight field?",
        options: ["A. Only Notifications with the highest weight for the same record and recipients are sent", "B. A Weight value of zero means that no email should be sent", "C. The Weight value defaults to zero", "D. A Weight value of zero means the Notification is always sent when the Notification's When to send criteria is met"],
        correctAnswer: 1,
        explanation: "The correct answer is B. A Weight value of zero means that no email should be sent. This is FALSE.\n\nThe Weight field in ServiceNow email notifications determines the order in which notifications are processed.\n\nStatement A (Correct): Only Notifications with the highest weight for the same record and recipients are sent - This is true.\n\nStatement C (Correct): The Weight value defaults to zero - By default, the Weight field is set to zero.\n\nStatement D (Correct): A Weight value of zero means the Notification is always sent when the Notification's When to send criteria is met - If no other notifications have a higher weight, it will be sent.\n\nStatement B (Incorrect): A weight of zero doesn't prevent an email from being sent; it simply means the notification has the lowest priority. If no other notifications are triggered and the 'When to send' conditions are met, a notification with a weight of 0 will be sent."
    },
    {
        question: "Which of the following objects does a Display Business Rule NOT have access to?",
        options: ["A. previous", "B. GlideSystem", "C. g_scratchpad", "D. current"],
        correctAnswer: 0,
        explanation: "The correct answer is A (previous).\n\nA Display Business Rule executes before the form is rendered to the user. Its primary purpose is to add information to the g_scratchpad object, which the client-side script can then access.\n\nThe current GlideRecord object is available, representing the record being displayed. GlideSystem (accessible via gs) provides access to server-side scripting APIs.\n\nHowever, since Display Business Rules run before any form interaction or submission, there is no 'previous' version of the record available. The previous object typically holds the values of the record before a change, which only exists when records are updated or inserted.\n\nSince a display rule is for displaying, not changing, there's no previous record to reference. Therefore, Display Business Rules inherently lack access to the previous object."
    },
    {
        question: "Which of the following features are available to Global applications? (Choose two.)",
        options: ["A. Automated Test Framework", "B. Source Control", "C. Delegated Development", "D. Flow Designer"],
        correctAnswer: [0, 3],
        explanation: "The correct answers are A and D: Automated Test Framework and Flow Designer.\n\nA. Automated Test Framework (ATF): ATF is indeed available to Global applications. It is a core platform feature that allows developers to create and run automated tests to ensure the quality and stability of their applications.\n\nD. Flow Designer: Flow Designer is another critical feature accessible to Global applications. It allows developers to automate business processes through a visual, drag-and-drop interface.\n\nWhy the other options are less suitable:\n\nB. Source Control: While Source Control Integration is a core capability, its primary purpose is version control and team collaboration, helpful across all application scopes.\n\nC. Delegated Development: This is primarily used to grant specific users or groups permission to develop within a specific application scope, not necessarily required for Global applications."
    },
    {
        question: "Which one of the following is NOT a UI Action type?",
        options: ["A. List choice", "B. Form button", "C. List banner button", "D. Form choice"],
        correctAnswer: 3,
        explanation: "The correct answer is D, 'Form choice.'\n\nUI Actions in ServiceNow are scripts that add buttons, links, and context menu items to forms and lists.\n\nLet's break down the other options:\n\nA. List choice: A list choice UI Action adds a choice list (dropdown menu) to a list view.\n\nB. Form button: A form button UI Action adds a button to a form. Clicking this button typically triggers a script.\n\nC. List banner button: A list banner button UI Action appears as a button in the banner at the top of a list view.\n\n'Form choice,' however, is not a standard or recognized UI Action type in ServiceNow. While you can certainly implement dropdowns or choice lists on forms through other means, there isn't a dedicated UI Action type specifically called 'Form choice.'"
    },
    {
        question: "Which of the following is NOT supported by Flow Designer?",
        options: ["A. Call a subflow from a flow", "B. Test a flow with rollback", "C. Use Delegated Developer", "D. Run a flow from a MetricBase Trigger"],
        correctAnswer: 1,
        explanation: "The correct answer is B. Test a flow with rollback.\n\nFlow Designer is a ServiceNow feature that allows developers to automate processes using a visual, low-code environment.\n\nA. Call a subflow from a flow: This is supported, allowing modularity and reusability.\n\nC. Use Delegated Developer: Delegated Developers can indeed work on flows.\n\nD. Run a flow from a MetricBase Trigger: MetricBase triggers can absolutely initiate flows.\n\nHowever, Flow Designer's testing capabilities do not directly support rollback functionality. While you can test a flow and examine the data and results, there isn't an automatic rollback mechanism built into the testing interface to revert changes made by the flow during testing. If the flow makes unwanted changes, you would have to manually revert them."
    },
    {
        question: "Which of the following are true for reports in ServiceNow? (Choose three.)",
        options: ["A. Any user can see any report shared with them.", "B. Can be a graphical representation of data.", "C. All users can generate reports on any table.", "D. Can be run on demand by authorized users.", "E. Can be scheduled to be run and distributed by email."],
        correctAnswer: [1, 3, 4],
        explanation: "The correct answers are B, D, and E.\n\nB. Can be a graphical representation of data: ServiceNow reports support various visualizations like bar charts, pie charts, and line graphs.\n\nD. Can be run on demand by authorized users: Access to reports is controlled by roles and permissions. Users with appropriate permissions can execute reports.\n\nE. Can be scheduled to be run and distributed by email: ServiceNow allows administrators to schedule reports to run at specific intervals and email the results to designated recipients.\n\nWhy the other options are incorrect:\n\nA. Any user can see any report shared with them: While users can see reports shared specifically with them, it's not true that they can see any report. ServiceNow's role-based access control determines who can see which reports.\n\nC. All users can generate reports on any table: Not all users can generate reports on any table. Reporting access depends on roles and permissions associated with tables."
    },
    {
        question: "Modules must have a Link type. Which one of the following is a list of Link types?",
        options: ["A. List of Records, Separator, Catalog Type, Roles", "B. Assessment, List of Records, Separator, Timeline Page", "C. List of Records, Content Page, Order, URL (from arguments:)", "D. Assessment, List of Records, Content Page, Roles"],
        correctAnswer: 1,
        explanation: "The correct answer is B: Assessment, List of Records, Separator, Timeline Page.\n\nModules in ServiceNow are navigation elements that appear within an application. Each module needs a 'Link type,' which defines the action the module performs when clicked.\n\nOption B provides a legitimate list of Link types available in ServiceNow module configuration:\n- Assessment: Allows users to directly access or initiate assessments\n- List of Records: A standard type that displays a table's records based on specified filters\n- Separator: Acts as a visual divider in the application navigator\n- Timeline Page: Can present a timeline view of related activities, tasks, or records\n\nOptions A, C and D contain elements that are either not valid link types, or include inaccurate components. 'Catalog Type', 'Order', 'URL (from arguments:)', and 'Roles' are not standard link types."
    },
    {
        question: "Which one of the following is true for a table with the 'Allow configuration' Application Access option selected?",
        options: ["A. Only the in scope application's scripts can create Business Rules for the table", "B. Any user with the application's user role can modify the application's scripts", "C. Out of scope applications can create Business Rules for the table", "D. Out of scope applications can add new tables to the scoped application"],
        correctAnswer: 2,
        explanation: "The correct answer is C: Out of scope applications can create Business Rules for the table.\n\nThe Allow configuration Application Access option on a ServiceNow table determines the extent to which applications outside the scope of the application owning the table can interact with and modify the table's configuration.\n\nWhen this option is selected, it enables out-of-scope applications to create Business Rules that operate on that table. These rules can run independently of the original application's scope.\n\nOption A is incorrect because the Allow configuration option explicitly lets out-of-scope applications create Business Rules.\n\nOption B is incorrect because the Allow configuration setting does not relate to user roles; instead, it's tied to application scopes and access control between applications.\n\nOption D is incorrect because Allow configuration deals with configuring existing tables, not adding new tables to a scoped application."
    },
    {
        question: "When working in the Form Designer, configuring the label of a field in a child table changes the label on which table(s)?",
        options: ["A. base table", "B. child table", "C. parent table", "D. all tables"],
        correctAnswer: 1,
        explanation: "The correct answer is B. child table.\n\nWhen you modify the label of a field directly within the Form Designer while working on a child table, the change is localized to that specific child table. The Form Designer allows granular control over UI elements within the context of the current table.\n\nThe modification only changes how the field label is displayed on the child table's forms and lists. The base table or any parent tables remain unaffected.\n\nServiceNow utilizes a hierarchical table structure. Changes made to a child table typically do not propagate upwards to parent tables unless explicitly configured to do so. Altering the label of a field in the Form Designer of a child table specifically changes the label presentation for that child table's records and views."
    },
    {
        question: "Which one of the following is true?",
        options: ["A. A UI Policy's Actions execute before the UI Policy's Scripts", "B. The execution order for a UI Policy's Scripts and Actions is determined at runtime", "C. A UI Policy's Scripts execute before the UI Policy's Actions", "D. A UI Policy's Actions and Scripts execute at the same time"],
        correctAnswer: 0,
        explanation: "The correct answer is A. A UI Policy's Actions execute before the UI Policy's Scripts.\n\nIn ServiceNow, when a UI Policy runs:\n1. The UI Policy condition is evaluated\n2. If the condition is true, the UI Policy Actions (like setting fields visible, read-only, or mandatory) are executed first\n3. After that, any associated UI Policy Script runs\n\nThis order ensures that UI actions are applied before any custom scripting logic is executed."
    },
    {
        question: "Here is the Business Rule script template: (function() ... )(); This type of JavaScript function is known as:",
        options: ["A. Constructor", "B. Scoped", "C. Anonymous", "D. Self-invoking"],
        correctAnswer: 3,
        explanation: "The correct answer is D. Self-invoking.\n\nA function that runs immediately after being defined, such as (function() ... )(), is known as a self-invoking function. This pattern is commonly used in ServiceNow Business Rules to create a scoped execution context that prevents variable collisions and maintains code encapsulation."
    },
    {
        question: "Which method call returns true only if the currently logged in user has the catalog_admin role and in no other case?",
        options: ["A. g_user.hasRole('catalog_admin')", "B. g_user.hasRoleExactly('catalog_admin')", "C. g_user.hasRoleOnly('catalog_admin')", "D. g_user.hasRoleFromList('catalog_admin')"],
        correctAnswer: 1,
        explanation: "The correct answer is B. g_user.hasRoleExactly('catalog_admin').\n\ng_user is a GlideUser object that allows you to retrieve information about the currently logged-in user.\n\ng_user.hasRole('catalog_admin') returns true if the user has the 'catalog_admin' role or any role that contains 'catalog_admin', including inherited roles.\n\ng_user.hasRoleExactly('catalog_admin') returns true only if the user has the 'catalog_admin' role and no other roles. This perfectly fits the question's requirement.\n\ng_user.hasRoleOnly('catalog_admin') is not a valid method in the GlideUser API.\n\ng_user.hasRoleFromList('catalog_admin') is also not a standard GlideUser method.\n\nTherefore, g_user.hasRoleExactly('catalog_admin') ensures that the logged-in user possesses only the 'catalog_admin' role, fulfilling the 'in no other case' condition."
    },
    {
        question: "There is a basic strategy when creating a Utils Script Include. Identify the step that does not belong.",
        options: ["A. Identify the table", "B. Script the function(s)", "C. Create a class", "D. Create a prototype object from the new class"],
        correctAnswer: 0,
        explanation: "The correct answer is A, 'Identify the table.'\n\nUtils Script Includes are designed to contain reusable functions that can be used across multiple scripts and applications. They are intended to be table-agnostic.\n\nSteps B, C, and D are all fundamental to creating a well-structured Utils Script Include:\n- B: 'Script the function(s)' is the core purpose: defining the reusable logic\n- C: 'Create a class' is the standard ServiceNow best practice for organizing script includes\n- D: 'Create a prototype object from the new class' makes the functions accessible for use in other scripts\n\nIdentifying a specific table (A) contradicts the utility nature of these script includes. If a script include is tied to a specific table, it should instead be a business rule, client script, or another appropriate type. Utils are intended for global, reusable functionality."
    },
    {
        question: "Which roles grant access to source control repository operations such as importing applications from source control, or linking an application to source control? (Choose two.)",
        options: ["A. source_control", "B. source_control_admin", "C. admin", "D. git_admin"],
        correctAnswer: [0, 2],
        explanation: "The correct answers are A and C: source_control and admin.\n\nThe source_control role directly grants the user the ability to perform basic operations on the source control integration. This generally includes the capability to commit changes, update from the repository, and view the status.\n\nThe admin role in ServiceNow is a superuser role that grants almost unrestricted access to the entire platform, including managing source control configurations.\n\nThe source_control_admin role (option B) does not exist as a standard role within ServiceNow.\n\nThe git_admin role (option D) is also not a standard ServiceNow role.\n\nTherefore, the source_control role provides specific access to source control operations, and the admin role grants global access, including source control."
    },
    {
        question: "When configuring the content of an Email Notification, which syntax should be used to reference the properties of an event triggering the Notification?",
        options: ["A. $ event.<property name>", "B. $ current.<property name>", "C. $ <property name>.getDisplayValue()", "D. $ gs.<property name>"],
        correctAnswer: 0,
        explanation: "The correct syntax for referencing event properties within a ServiceNow email notification triggered by an event is $ event.<property name>.\n\nThis syntax allows you to directly access parameters passed when the event was fired.\n\n$ current.<property name> refers to properties of the current record on which the notification is being triggered, relevant for notifications based on record changes.\n\n$ <property name>.getDisplayValue() relates to record properties and getDisplayValue() is used to retrieve the display value of a field from a GlideRecord object.\n\n$ gs.<property name> provides access to various system-level methods and properties, but it's not the correct way to access event parameters.\n\nWhen an event is fired in ServiceNow, you can pass parameters along with it. These parameters can then be referenced in an email notification using the $ event.<property name> syntax."
    },
    {
        question: "Which one of the following is true for a Script Include with a Protection Policy value of Protected?",
        options: ["A. Any user with the protected_edit role can see and edit the Script Include", "B. The Protection policy option can only be enabled by a user with the admin role", "C. The Protection Policy is applied only if the glide.app.apply_protection system property value is true", "D. The Protection Policy is applied only if the application is downloaded from the ServiceNow App Store"],
        correctAnswer: 3,
        explanation: "The correct answer is D. The Protection Policy is applied only if the application is downloaded from the ServiceNow App Store.\n\nServiceNow's Application Protection mechanism provides a way to safeguard the intellectual property of applications distributed through the ServiceNow App Store.\n\nWhy A is incorrect: While users with specific roles might have broader access, the core purpose of protection is to limit modification.\n\nWhy B is incorrect: The ability to set the Protection Policy is typically tied to application scoping and developer roles within the application scope, not exclusively to the admin role.\n\nWhy C is incorrect: The glide.app.apply_protection property controls the enforcement of application scopes in general, not the specific protection applied by the App Store.\n\nWhy D is correct: The Protection Policy is specifically designed for applications distributed via the ServiceNow App Store. When an application is downloaded and installed, the Protection Policy restricts modifications, hiding implementation details from the customer."
    },
    {
        question: "Which one of the following is true for GlideUser (g_user) methods?",
        options: ["A. Can be used in Client Scripts and UI Policies only", "B. Can be used in Business Rules only", "C. Can be used in Client Scripts, UI Policies, and UI Actions", "D. Can be used in Business Rules, and Scripts Includes"],
        correctAnswer: 2,
        explanation: "The correct answer is C: Can be used in Client Scripts, UI Policies, and UI Actions.\n\nGlideUser (g_user) is a client-side API in ServiceNow providing access to information about the currently logged-in user.\n\nClient Scripts, UI Policies, and UI Actions all execute on the client-side. Client Scripts respond to events happening in forms and lists. UI Policies control the visibility and editability of fields based on conditions. UI Actions, when configured to be client-side, execute JavaScript in the browser.\n\nBusiness Rules and Script Includes, however, are server-side. Using the client-side g_user object on the server side would not work, as the user's browser context and its associated information are unavailable to the server."
    },
    {
        question: "When configuring a module, what does the Override application menu roles configuration option do?",
        options: ["A. Users with the module role but without access to the application menu access the module", "B. Self-Service users can access the module even though they do not have roles", "C. Admin is given access to the module even if Access Controls would ordinarily prevent access", "D. Users with access to the application menu can see the module even if they don't have the module role"],
        correctAnswer: 0,
        explanation: "The correct answer is A: Users with the module role but without access to the application menu access the module.\n\nWhen the 'Override application menu roles' option is selected, the roles specified directly on the module take precedence over the roles associated with the application menu itself.\n\nThis means a user who does not have a role that grants access to the application menu can still access the module if they have the role(s) specifically defined on the module configuration. This enables more granular control over access.\n\nWithout this override, users must possess a role granting access to the application menu AND possess the role specified on the module. With the override, the module's roles become the primary gatekeeper."
    },
    {
        question: "Which platform feature can be used to determine the relationships between field in an Import Set table to field in an existing ServiceNow table?",
        options: ["A. Business Service Management Map", "B. Data Sources", "C. Transform Map", "D. CI Relationship Builder"],
        correctAnswer: 2,
        explanation: "The correct answer is C, Transform Map.\n\nA Transform Map in ServiceNow is the mechanism by which data from an Import Set table is mapped and transformed into the target ServiceNow table's fields. It defines the relationships between fields in the source (Import Set) and the destination table.\n\nData Sources (B) are primarily used to define where the data is coming from (e.g., a file, a JDBC connection), but they don't define the field-level relationships.\n\nBusiness Service Management Map (A) visually displays relationships between business services and infrastructure, not field mappings during data imports.\n\nThe CI Relationship Builder (D) is used to establish relationships between Configuration Items (CIs), not for mapping data during import processes."
    },
    {
        question: "When configuring a REST Message, the Endpoint is:",
        options: ["A. The commands to the REST script to stop execution", "B. The URI of the data to be accessed, queried, or modified", "C. Information about the format of the returned data", "D. The response from the provider indicating there is no data to send back"],
        correctAnswer: 1,
        explanation: "The correct answer is B: The URI of the data to be accessed, queried, or modified.\n\nREST (Representational State Transfer) relies on stateless, client-server communication. Within ServiceNow, a REST Message allows you to easily integrate with external systems via REST APIs.\n\nThe Endpoint field in a REST Message configuration is specifically designed to hold the URI (Uniform Resource Identifier). This URI points to the resource you are targeting on the external system.\n\nThink of it like a postal address. The Endpoint URI tells ServiceNow exactly where to send its request (to access, query, or modify data). Without a valid and accurate Endpoint URI, the REST Message won't know where to send the request and the integration will fail."
    },
    {
        question: "When evaluating Access Controls, ServiceNow searches and evaluates:",
        options: ["A. Only for matches on the current table", "B. Only for matches on the current field", "C. From the most specific match to the most generic match", "D. From the most generic match to the most specific match"],
        correctAnswer: 2,
        explanation: "The correct answer is C: From the most specific match to the most generic match.\n\nServiceNow's Access Control List (ACL) evaluation process prioritizes specificity. This means the system first looks for ACL rules that are very precisely tailored to the specific table and field being accessed.\n\nIf no direct match exists, it then broadens the search to include rules applying to the parent table and the (any field) or specific field. If still no match is found, the system continues moving up the table hierarchy to more generic ACLs.\n\nFor instance, an ACL rule on incident.priority would take precedence over one on just incident. This ensures that specific rules override more general ones, allowing for fine-grained permission management."
    },
    {
        question: "In a Business Rule, which one of the following returns true if the currently logged in user has the admin role?",
        options: ["A. g_form.hasRoleExactly('admin')", "B. gs.hasRole('admin')", "C. g_form.hasRole('admin')", "D. gs.hasRoleExactly('admin')"],
        correctAnswer: 1,
        explanation: "The correct answer is B, gs.hasRole('admin').\n\nIn a Business Rule, gs refers to the GlideSystem API, the server-side scripting API. g_form, on the other hand, is a client-side API primarily used for manipulating the form interface.\n\nhasRole() returns true if the user has the specified role or any role that contains the specified role. hasRoleExactly() only returns true if the user has exactly the specified role and no other roles are considered.\n\nIn most cases, the broader check using hasRole() is what's intended for checking elevated privileges. This method efficiently determines whether the current user possesses the 'admin' role and operates server-side, providing a reliable mechanism for verifying administrative privileges before executing privileged code."
    },
    {
        question: "From the list below, identify one reason an application might NOT be a good fit with ServiceNow.",
        options: ["A. Needs workflow to manage processes", "B. Requires as-is use of low-level programming libraries", "C. Requires reporting capabilities", "D. Uses forms extensively to interact with data"],
        correctAnswer: 1,
        explanation: "The correct answer is B. Requires as-is use of low-level programming libraries.\n\nServiceNow is a high-productivity platform-as-a-service (PaaS) designed to rapidly develop and deploy applications using a low-code/no-code approach.\n\nOption A aligns well with ServiceNow's core strengths. ServiceNow is renowned for its robust workflow engine.\n\nOption C is also a good fit. ServiceNow provides extensive reporting and analytics capabilities.\n\nOption D is also suitable. ServiceNow's platform is designed around forms-based data entry and management.\n\nHowever, Option B indicates a need for functionalities that are more easily implemented outside the purview of the ServiceNow platform. If an application's functionality is intimately tied to specific, unchangeable low-level libraries, integrating it with ServiceNow becomes difficult and counterproductive. ServiceNow applications are written in JavaScript and do not allow direct, low-level library integration."
    },
    {
        question: "Identify the incorrect statement about Delegated Development in ServiceNow.",
        options: ["A. Administrators can grant non-admin users the ability to develop global applications.", "B. Administrators can specify which application file types the developer can access.", "C. Administrators can grant the developer access to script fields.", "D. Administrators can grant the developer access to security records."],
        correctAnswer: 0,
        explanation: "The incorrect statement is A: 'Administrators can grant non-admin users the ability to develop global applications.'\n\nDelegated Development in ServiceNow is a feature that allows administrators to grant specific development rights to non-admin users. This enables a division of labor and empowers business users to contribute to application development without requiring full administrative access.\n\nStatement B is correct because administrators can specify which application file types a developer can access.\n\nStatement C is also correct. Administrators can grant delegated developers access to script fields.\n\nStatement D is also correct. Administrators can grant developers access to security records such as ACLs.\n\nHowever, delegated developers are not typically granted the ability to create or modify global applications directly. Global applications operate outside of the application scope boundaries and require full administrative privileges. The purpose of delegated development is to empower scoped application development, not provide access to the global scope."
    },
    {
        question: "One of the uses of the ServiceNow REST API Explorer is:",
        options: ["A. Practice using REST to interact with public data providers", "B. Find resources on the web for learning about REST", "C. Convert SOAP Message functions to REST methods", "D. Create sample code for sending REST requests to ServiceNow"],
        correctAnswer: 3,
        explanation: "The correct answer is D, 'Create sample code for sending REST requests to ServiceNow.'\n\nThe ServiceNow REST API Explorer is a powerful tool within the ServiceNow platform specifically designed to facilitate interaction with ServiceNow's REST APIs.\n\nInstead, it allows developers to explore available ServiceNow APIs, understand their parameters and expected responses, and, crucially, generate ready-to-use code snippets in various programming languages (like JavaScript, Python, cURL, etc.).\n\nThese snippets demonstrate how to construct and send REST requests to ServiceNow instances, making it significantly easier for developers to integrate external applications and systems with ServiceNow. By generating this sample code, the API Explorer greatly accelerates the development process and reduces the learning curve associated with implementing ServiceNow REST integrations."
    },
    {
        question: "Which one of the following is true regarding Application Scope?",
        options: ["A. All applications are automatically part of the Global scope", "B. Applications downloaded from 3rd party ServiceNow application developers cannot have naming conflicts", "C. Any developer can edit any application", "D. Developers can choose the prefix for a scope's namespace"],
        correctAnswer: 1,
        explanation: "The correct answer is B: Applications downloaded from 3rd party ServiceNow application developers cannot have naming conflicts.\n\nApplication scoping in ServiceNow is a crucial security and governance feature designed to prevent naming collisions and maintain the integrity of the platform.\n\nWhen an application is created within a specific scope, ServiceNow enforces a unique namespace based on a prefix determined by ServiceNow. This prefix helps distinguish applications and their components from those in other scopes.\n\nThe primary benefit of scoping is isolation. By isolating applications, ServiceNow prevents custom scripts and configurations from interfering with other applications or the core ServiceNow platform. Third-party applications obtained through the ServiceNow Store are inherently scoped, thereby avoiding naming conflicts with existing applications within your instance."
    },
    {
        question: "Which one of the following is the baseline behavior of a table in a privately-scoped application?",
        options: ["A. The table and its data are not accessible using web services", "B. Any Business Rule can read, write, delete, and update from the table", "C. Only artifacts in the table's application can read from the table", "D. All application scopes can read from the table"],
        correctAnswer: 3,
        explanation: "The correct answer is D. All application scopes can read from the table.\n\nIn ServiceNow, application scoping provides a mechanism to encapsulate and protect application data and logic. However, baseline behavior leans towards openness, especially for reading data.\n\nPrivately-scoped applications do restrict write access by default, enhancing data integrity. But read access is generally allowed from all application scopes. This design choice facilitates cross-application functionality and integration if desired, while still providing isolation at the write level.\n\nOption A is incorrect because web services can be explicitly configured to access scoped tables. Option B is incorrect because application scoping by default prevents Business Rules from other scopes from directly reading, writing, or deleting data. Option C is not entirely accurate; while artifacts in the table's application can read the table, the baseline behavior allows other scopes to read as well."
    },
    {
        question: "Which one of the following is NOT a purpose of application scoping?",
        options: ["A. Provide a relationship between application artifacts", "B. Provide a way of tracking the user who developed an application", "C. Provide a namespace (prefix and scope name) to prevent cross application name collisions", "D. Provide controls for how scripts from another scope can alter tables in a scoped application"],
        correctAnswer: 1,
        explanation: "The correct answer is B, 'Provide a way of tracking the user who developed an application.'\n\nApplication scoping in ServiceNow primarily addresses application isolation, namespace management, and controlled access to data and functionality between different applications.\n\nOption A is correct because scoping establishes relationships between different components (artifacts) within an application.\n\nOption C is correct because application scoping creates a unique namespace (identified by a prefix and scope name) for an application.\n\nOption D is also correct because application scoping allows administrators to define how scripts from other applications can interact with tables and data within a scoped application.\n\nOption B, on the other hand, is incorrect. While ServiceNow does track user activity and changes within the system through update sets and history logs, application scoping is not the primary mechanism for tracking the developer of an application. The system tracks who modified records, but this is independent of the scoping mechanism itself."
    },
    {
        question: "It is best practice to define the business requirements and the process(es) an application will manage as part of the application development plan. What are some of the considerations to document as part of the business process?",
        options: ["A. Business problem, data input/output, users/stakeholders, and process steps", "B. Business problem, data input/output, project schedule, and process steps", "C. Business problem, data input/output, users/stakeholders, and database capacity", "D. Business problem, users/stakeholders, available licenses, and database capacity"],
        correctAnswer: 0,
        explanation: "The best answer is A. Business problem, data input/output, users/stakeholders, and process steps.\n\nA robust business process documentation needs to explicitly outline the core problem the application aims to solve. Understanding the pain points clarifies the application's purpose and scope.\n\nEqually important is detailing the data flow: what data is fed into the system (input) and what the system produces as a result (output).\n\nIdentifying all users and stakeholders ensures that the application caters to their needs and roles, considering permissions and user experience.\n\nFinally, meticulously documenting each step of the process, from initiation to completion, is essential for guiding application design, development, and testing.\n\nOption B includes 'project schedule,' which, while important for overall project management, isn't directly a core component of the business process itself. Option C mentions 'database capacity,' which is a technical consideration handled separately. Option D also focuses on technical implementation details rather than process definition components."
    },
    {
        question: "Which of the following statements does NOT apply when extending an existing table?",
        options: ["A. The parent table's Access Controls are evaluated when determining access to the new table's records and fields", "B. The new table inherits the functionality built into the parent table", "C. The new table inherits all of the fields from the parent table", "D. You must script and configure all required behaviors"],
        correctAnswer: 3,
        explanation: "The correct answer is D. You must script and configure all required behaviors.\n\nWhen you extend a table in ServiceNow, you're creating a child table that inherits properties and behaviors from its parent table. This inheritance significantly reduces the amount of scripting and configuration needed for the new table.\n\nA is correct. ServiceNow's Access Control Lists (ACLs) are hierarchical. When accessing data in an extended table, the system checks both the child table's ACLs and the parent table's ACLs.\n\nB is also correct. The extended table automatically inherits the business rules, client scripts, UI policies, and other functionalities defined on the parent table.\n\nC is a fundamental aspect of table extension. The child table automatically includes all the columns (fields) defined in the parent table.\n\nD is incorrect. While you might need to add custom scripting and configurations specific to the new table's unique requirements, you don't have to script and configure all behaviors. The inheritance from the parent table provides a significant head start."
    },
    {
        question: "Which of the following CANNOT be debugged using the Field Watcher?",
        options: ["A. Business Rules", "B. Script Includes", "C. Client Scripts", "D. Access Controls"],
        correctAnswer: 1,
        explanation: "The correct answer is B. Script Includes.\n\nField Watcher is a debugging tool in ServiceNow specifically designed for monitoring the behavior of fields on a form or record.\n\nClient Scripts run in the browser, directly manipulating the form's fields, making them easily monitored.\n\nBusiness Rules execute on the server but often involve setting or modifying field values on a record, changes observable through Field Watcher when the rules are triggered.\n\nAccess Controls (ACLs) define user access permissions on data and their effect on field values can be indirectly observed via the Field Watcher.\n\nScript Includes, on the other hand, are reusable server-side script modules that define functions and classes. They are typically called from other scripts to perform specific tasks. They don't directly interact with or modify fields on a form in a way that Field Watcher can directly observe. To debug Script Includes, you would typically use server-side debugging tools like script logging (gs.log) or the ServiceNow script debugger."
    },
    {
        question: "Which objects can be used in Inbound Action scripts?",
        options: ["A. current and previous", "B. current and email", "C. current and event", "D. current and producer"],
        correctAnswer: 1,
        explanation: "The correct answer is B. current and email.\n\nIn ServiceNow Inbound Actions, the current object represents the target record that the inbound email is intended to create or update. It behaves similarly to the current object in other server-side scripts.\n\nThe email object provides access to the inbound email's properties, such as the sender (email.from), subject (email.subject), body (email.body), and attachments (email.attachments).\n\nYou use this object to extract data from the email and then populate the current record accordingly. For example, you might extract a user's name from the email body and use it to update the current.caller_id field on an incident record.\n\nThe previous object, available in many ServiceNow scripting contexts, is not available in Inbound Actions. The event object pertains to events triggered within ServiceNow. Similarly, the producer object is relevant for Service Catalog items and record producers, not inbound email processing."
    },
    {
        question: "Which one of the following is part of the client-side scripting API?",
        options: ["A. workflow.scratchpad", "B. GlideUser object (g_user)", "C. current and previous objects", "D. GlideSystem object (gs)"],
        correctAnswer: 1,
        explanation: "The correct answer is B, the GlideUser object (g_user).\n\nClient-side scripting in ServiceNow, executed within the user's browser, has specific APIs available for interaction.\n\nThe GlideUser object (g_user) is a critical part of this client-side API. It provides access to information about the currently logged-in user, such as their user ID, name, roles, and preferences.\n\nUsing g_user, client-side scripts can personalize the user experience, enforce access controls, and tailor functionality based on user attributes.\n\nOptions A, C, and D are not primarily client-side. workflow.scratchpad is typically used in workflows, which are server-side processes. The current and previous objects are mainly used in business rules, which also run on the server. The GlideSystem object (gs), while having some client-side counterparts, is largely a server-side API.\n\ng_user is specifically designed for client-side use, enabling scripts to directly interact with the logged-in user's information without server round trips."
    },
    {
        question: "Application developers configure ServiceNow using industry standard JavaScript to...",
        options: ["A. Enable the right-click to edit the context menus on applications in the navigator", "B. Extend and add functionality", "C. Customize the organization's company logo and banner text", "D. Configure the outgoing email display name"],
        correctAnswer: 1,
        explanation: "The correct answer is B: Extend and add functionality.\n\nServiceNow's application development framework heavily relies on JavaScript to customize and enhance the platform's capabilities beyond its out-of-the-box features.\n\nApplication developers use JavaScript in various areas, including client scripts, server-side scripts, business rules, UI policies, and workflow activities. These scripts manipulate data, automate processes, create dynamic user interfaces, and integrate with external systems.\n\nWhile options A, C, and D represent possible configurations within ServiceNow, they don't encapsulate the core, widespread application of JavaScript across the platform's development landscape.\n\nFundamentally, application developers use JavaScript to build custom applications, integrate systems, automate complex workflows, and tailor user experiences, all extending the platform's functionality."
    },
    {
        question: "How many applications menus can an application have?",
        options: ["A. 3, one for an application's user modules, one for an application's administrator modules, and one for the ServiceNow administrator's modules", "B. As many as the application design requires", "C. 2, one for an application's user modules and one for an application's administrator modules", "D. 1, which is used for all application modules"],
        correctAnswer: 1,
        explanation: "The correct answer is B: 'As many as the application design requires.'\n\nServiceNow's application development paradigm provides substantial flexibility in structuring applications. Application menus serve as primary navigation points for users to access different modules within an application.\n\nServiceNow doesn't impose a hard limit on the number of application menus an application can possess. Instead, the design of the application and its intended functionality dictates the number of required menus.\n\nIf an application requires a complex structure with multiple distinct user roles or functionalities, multiple application menus become necessary to organize the various modules effectively.\n\nOptions A, C, and D are all incorrect because they suggest limited numbers of application menus that are not consistent with ServiceNow's design flexibility. The key concept here is modularity and customizable user experience; each application should be tailored to its specific needs."
    },
    {
        question: "The source control operation used to store local changes on an instance for later application is called a(n):",
        options: ["A. Branch", "B. Tag", "C. Stash", "D. Update set"],
        correctAnswer: 2,
        explanation: "The correct answer is C. Stash.\n\nA stash is a temporary storage area in Git (and by extension, ServiceNow's source control integration, which is based on Git) where you can save changes you've made to your working directory without committing them.\n\nThis allows you to switch branches, pull in updates, or perform other operations that would be problematic with uncommitted changes. Think of it as a 'pause' button for your work-in-progress. You can then 'pop' the stash later to restore those changes.\n\nBranches allow parallel versions of the repository. Tags mark specific points in the repository's history. Update sets are ServiceNow's older mechanism for capturing and moving configurations and customizations between instances.\n\nThe key distinction is the temporary, non-committal nature of a stash, making it perfect for storing local changes temporarily before committing them."
    },
    {
        question: "What syntax is used in a Record Producer script to access values from Record Producer form fields?",
        options: ["A. producer.field_name", "B. producer.variablename", "C. current.variable_name", "D. current.field_name"],
        correctAnswer: 1,
        explanation: "The correct answer is B. producer.variablename.\n\nIn Record Producer scripts, the form fields (variables) are accessed via the producer object.\n\nYou use producer.variable_name to get the value entered in that variable.\n\nThe current object refers to the record being created or updated after the producer runs, so it's not used to access the form input values directly in the script."
    },
    {
        question: "Which of the following methods prints a message on a blue background to the top of the current form by default?",
        options: ["A. g_form.addInfoMsg()", "B. g_form.addInfoMessage()", "C. g_form.showFieldMessage()", "D. g_form.showFieldMsg()"],
        correctAnswer: 1,
        explanation: "The correct answer is B, g_form.addInfoMessage().\n\nThis method is specifically designed in ServiceNow to display an informational message at the top of the current form. By default, the message appears with a blue background, indicating its informational nature and distinguishing it from error or warning messages.\n\nOption A, g_form.addInfoMsg(), is not a valid ServiceNow API method. ServiceNow API names are case sensitive and must match exactly.\n\nOption C, g_form.showFieldMessage(), is used to display a message associated with a specific field on the form, not at the top of the form.\n\nOption D, g_form.showFieldMsg(), similar to option A, is not a recognized or valid ServiceNow API method.\n\ng_form.addInfoMessage() is the standard and recommended method for displaying general informational messages at the top of a ServiceNow form, defaulting to a blue background."
    },
    {
        question: "A scoped application containing Flow Designer content dedicated to a particular application is called a(n):",
        options: ["A. Spoke", "B. Bundle", "C. Action", "D. Flow"],
        correctAnswer: 0,
        explanation: "The correct answer is A (Spoke).\n\nA Spoke in ServiceNow Flow Designer is a scoped application that contains pre-built actions, flows, and subflows designed to automate tasks related to a specific application or integration.\n\nSpokes allow developers to package and reuse automation logic, simplifying the development process and promoting consistency across different instances. The key feature of a Spoke is its focus on providing specific functionality for a particular area, making it highly reusable.\n\nA spoke allows developers to extend the capabilities of the Now Platform by integrating with external systems or automating application-specific processes.\n\nBundle can refer to a collection of related items, but it's not the specific term used in ServiceNow's Flow Designer. Action is a single, discrete operation within a flow or subflow, not a container for multiple flows. Flow is a sequence of actions and conditions, not the higher-level container."
    },
    {
        question: "What is a Module?",
        options: ["A. The functionality within an application menu such as opening a page in the content frame or a separate tab or window", "B. A group of menus, or pages, providing related information and functionality to end-users", "C. A way of helping users quickly access information and services by filtering the items in the Application Navigator", "D. A web-based way of providing software to end-users"],
        correctAnswer: 0,
        explanation: "The correct answer is A.\n\nA module is a link within an application menu that navigates users to a specific area or functionality within the ServiceNow instance. It represents a distinct element within the application, allowing users to directly access specific forms, lists, reports, or other functionalities.\n\nModules control what appears in the content frame (the main working area) of ServiceNow, or may even open a separate tab or window depending on their configuration.\n\nOption B describes an Application rather than a module. An application is a collection of modules, menus, and tables providing related information and functionality.\n\nOption C alludes to Filters or Favorites, which are user-specific ways to customize navigation but not the inherent definition of a module.\n\nOption D speaks more generally about Software as a Service (SaaS), not the specific function of a module.\n\nModules are configurable objects within ServiceNow that link to records, external URLs, UI Pages, or other ServiceNow interfaces. Understanding modules is crucial for application developers because they determine how users interact with and access the application's features."
    },
    {
        question: "Which source control operation is available from BOTH Studio and the Git Repository?",
        options: ["A. Create Branch", "B. Apply Remote Changes", "C. Stash Local Changes", "D. Edit Repository Configurations"],
        correctAnswer: 0,
        explanation: "The correct answer is A. Create Branch.\n\nCreating a new branch is a fundamental operation in Git version control. Branches allow developers to work on new features or bug fixes in isolation without affecting the main codebase.\n\nThis operation is core to Git's branching model and can be initiated from both ServiceNow Studio (within the Studio's source control integration) and directly from Git (using command-line or a Git GUI client pointed at the Git repository).\n\nApply Remote Changes (Pull): While Studio allows developers to pull remote changes, the Git repository itself doesn't 'apply' changes; it serves as the source of those changes.\n\nStash Local Changes: Stashing is a local operation that temporarily saves changes. It's primarily a local function existing only in the developer's local working directory.\n\nEdit Repository Configurations: Editing repository configurations is typically done directly within the Git repository hosting platform. Studio can be configured to point to a specific repository, but it doesn't manage the repository's global settings in the same way."
    },
    {
        question: "Which one of the following is NOT required to link a ServiceNow application to a Git repository?",
        options: ["A. Password", "B. URL", "C. User name", "D. Application name"],
        correctAnswer: 3,
        explanation: "The correct answer is D (Application name).\n\nLinking a ServiceNow application to a Git repository involves authenticating and authorizing ServiceNow to access the repository. This necessitates credentials like a username and password (or a token), and the URL of the Git repository.\n\nUsername and password (or token) are essential for authentication. These credentials verify that ServiceNow has the right to access and modify the Git repository.\n\nThe URL points to the specific location of the repository on platforms like GitHub, GitLab, or Bitbucket. This tells ServiceNow where to find the application's code.\n\nThe application name, while important within ServiceNow, is not directly used for establishing the connection with the external Git repository. The Git repository is identified by its URL, and the access is controlled by the provided credentials.\n\nTherefore, while the application name is important for identification within ServiceNow, it's not a required parameter for setting up the connection to the external Git repository."
    },
    {
        question: "Which Report Type(s) can be created by right-clicking on a column header in a table's list?",
        options: ["A. Bar Chart, Pie Chart, Histogram, and Line", "B. Bar Chart", "C. Bar Chart, Pie Chart, and Histogram", "D. Bar Chart and Pie Chart"],
        correctAnswer: 3,
        explanation: "The correct answer is D. Bar Chart and Pie Chart.\n\nServiceNow's user interface provides a quick way to generate these two report types directly from a column header in a table list.\n\nRight-clicking a column header and selecting 'Quick Chart' (or similar wording, depending on the ServiceNow version) offers these two common visualization options for a fast overview of the data distribution in that column.\n\nChoosing 'Bar Chart' presents data in a column-based format, effectively demonstrating the frequency or count of each distinct value within the selected column.\n\nSimilarly, opting for a 'Pie Chart' visualizes the proportion of each unique value relative to the total number of records.\n\nHistograms, while valuable for showing data distribution, and Line charts, used for visualizing trends over time, are typically not offered as direct, one-click options from the column header. Creating them generally requires accessing the report designer and configuring the report more explicitly."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = new Set();
let userAnswers = {};
let selectedAnswers = {}; // For storing selected options when multiple answers are allowed

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = new Set();
    userAnswers = {};
    selectedAnswers = {};
    document.getElementById('result-section').classList.add('hidden');
    document.getElementById('question-section').style.display = 'block';
    document.querySelector('.button-group').style.display = 'flex';
    loadQuestion();
}

function loadQuestion() {
    const question = questions[currentQuestion];
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');

    // Display question
    questionText.textContent = 'Question ' + (currentQuestion + 1) + ': ' + question.question;
    optionsContainer.innerHTML = '';

    // Determine if this is a multiple choice question
    const isMultiple = Array.isArray(question.correctAnswer);
    const correctAnswers = isMultiple ? question.correctAnswer : [question.correctAnswer];

    // Display options
    for (let i = 0; i < question.options.length; i++) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = question.options[i];
        optionDiv.dataset.index = i;

        // Add checkbox for multiple choice questions
        if (isMultiple) {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'option-checkbox';
            checkbox.dataset.index = i;
            optionDiv.insertBefore(checkbox, optionDiv.firstChild);
        }

        optionDiv.onclick = (function(index) {
            return function() {
                if (isMultiple) {
                    selectMultipleOption(index);
                } else {
                    selectOption(index);
                }
            };
        })(i);

        optionsContainer.appendChild(optionDiv);
    }

    // Restore previous answers if exist
    if (selectedAnswers[currentQuestion]) {
        const options = optionsContainer.querySelectorAll('.option');
        selectedAnswers[currentQuestion].forEach(index => {
            const checkbox = options[index].querySelector('.option-checkbox');
            if (checkbox) {
                checkbox.checked = true;
                options[index].classList.add('selected');
            }
        });
    }

    // Remove explanation
    let explanationDiv = document.getElementById('explanation-section');
    if (explanationDiv) {
        explanationDiv.remove();
    }

    // Display explanation and styling if already answered
    if (answered.has(currentQuestion) && question.explanation) {
        if (isMultiple) {
            displayMultipleAnswerFeedback();
        } else {
            displayExplanation(question.explanation);
            const options = optionsContainer.querySelectorAll('.option');
            const selectedIndex = userAnswers[currentQuestion];
            if (selectedIndex === question.correctAnswer) {
                options[selectedIndex].classList.add('correct');
            } else {
                options[selectedIndex].classList.add('incorrect');
                options[question.correctAnswer].classList.add('correct');
            }
            options.forEach(opt => opt.style.pointerEvents = 'none');
        }
    }

    updateButtons();
    updateProgress();
}

function selectOption(index) {
    const optionsContainer = document.getElementById('options-container');
    const options = optionsContainer.querySelectorAll('.option');
    const question = questions[currentQuestion];

    // Remove previous selections
    options.forEach(opt => opt.classList.remove('selected', 'correct', 'incorrect'));

    // Store user's answer
    const isFirstAnswer = userAnswers[currentQuestion] === undefined;
    userAnswers[currentQuestion] = index;
    answered.add(currentQuestion);

    // Show feedback
    options[index].classList.add('selected');

    if (index === question.correctAnswer) {
        options[index].classList.add('correct');
        // Only increment score on first correct answer
        if (isFirstAnswer) {
            score++;
        }
    } else {
        options[index].classList.add('incorrect');
        options[question.correctAnswer].classList.add('correct');
    }

    // Disable further clicks
    options.forEach(opt => opt.style.pointerEvents = 'none');

    // Show explanation
    if (question.explanation) {
        displayExplanation(question.explanation);
    }

    // Update buttons after answer
    updateButtons();
}

function selectMultipleOption(index) {
    const optionsContainer = document.getElementById('options-container');
    const options = optionsContainer.querySelectorAll('.option');
    const question = questions[currentQuestion];

    // Initialize selected answers for this question
    if (!selectedAnswers[currentQuestion]) {
        selectedAnswers[currentQuestion] = [];
    }

    const checkbox = options[index].querySelector('.option-checkbox');

    // Toggle selection
    if (checkbox.checked) {
        checkbox.checked = false;
        options[index].classList.remove('selected');
        selectedAnswers[currentQuestion] = selectedAnswers[currentQuestion].filter(i => i !== index);
    } else {
        checkbox.checked = true;
        options[index].classList.add('selected');
        if (!selectedAnswers[currentQuestion].includes(index)) {
            selectedAnswers[currentQuestion].push(index);
        }
    }

    // Check if answer is complete (user can submit)
    updateButtons();
}

function updateButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const question = questions[currentQuestion];
    const isMultiple = Array.isArray(question.correctAnswer);

    prevBtn.disabled = currentQuestion === 0;

    // Check if question is answered
    let isAnswered = false;
    if (isMultiple) {
        isAnswered = selectedAnswers[currentQuestion] && selectedAnswers[currentQuestion].length > 0;
    } else {
        isAnswered = answered.has(currentQuestion);
    }

    nextBtn.disabled = !isAnswered;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next';
    }
}

function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width = progress + '%';
    progressText.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + questions.length;
}

function displayExplanation(explanation) {
    let explanationDiv = document.getElementById('explanation-section');
    
    if (!explanationDiv) {
        explanationDiv = document.createElement('div');
        explanationDiv.id = 'explanation-section';
        explanationDiv.className = 'explanation-section';
        document.getElementById('question-section').appendChild(explanationDiv);
    }
    
    var parts = explanation.split('\n\n');
    var html = '<strong>Explanation:</strong>';
    for (var i = 0; i < parts.length; i++) {
        html += '<p>' + parts[i] + '</p>';
    }
    explanationDiv.innerHTML = html;
}

function checkMultipleAnswer() {
    const question = questions[currentQuestion];
    const optionsContainer = document.getElementById('options-container');
    const options = optionsContainer.querySelectorAll('.option');
    const correctAnswers = question.correctAnswer;
    const userAnswers_multiple = selectedAnswers[currentQuestion] || [];

    // Sort arrays for comparison
    const sortedCorrect = correctAnswers.slice().sort();
    const sortedUser = userAnswers_multiple.slice().sort();

    // Check if answers match
    const isCorrect = JSON.stringify(sortedCorrect) === JSON.stringify(sortedUser);

    // Highlight options
    correctAnswers.forEach(idx => {
        options[idx].classList.add('correct');
    });

    userAnswers_multiple.forEach(idx => {
        if (!correctAnswers.includes(idx)) {
            options[idx].classList.add('incorrect');
        }
    });

    // Disable further changes
    options.forEach(opt => opt.style.pointerEvents = 'none');

    // Increment score if correct
    if (isCorrect) {
        score++;
    }

    // Mark as answered
    answered.add(currentQuestion);

    // Show explanation
    if (question.explanation) {
        displayExplanation(question.explanation);
    }

    // Update buttons
    updateButtons();
}

function displayMultipleAnswerFeedback() {
    const question = questions[currentQuestion];
    const optionsContainer = document.getElementById('options-container');
    const options = optionsContainer.querySelectorAll('.option');
    const correctAnswers = question.correctAnswer;
    const userAnswers_multiple = selectedAnswers[currentQuestion] || [];

    // Highlight options
    correctAnswers.forEach(idx => {
        options[idx].classList.add('correct');
    });

    userAnswers_multiple.forEach(idx => {
        if (!correctAnswers.includes(idx)) {
            options[idx].classList.add('incorrect');
        }
    });

    // Disable further changes
    options.forEach(opt => opt.style.pointerEvents = 'none');
}

document.getElementById('prev-btn').addEventListener('click', function() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

document.getElementById('next-btn').addEventListener('click', function() {
    const question = questions[currentQuestion];
    const isMultiple = Array.isArray(question.correctAnswer);

    if (isMultiple) {
        // For multiple choice, check answer and show feedback
        if (!answered.has(currentQuestion)) {
            checkMultipleAnswer();
        } else {
            // Already answered, move to next
            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                loadQuestion();
            } else {
                showResults();
            }
        }
    } else {
        // For single choice
        if (!answered.has(currentQuestion)) {
            // Answer not submitted yet, do nothing
            return;
        }
        
        // Answer submitted, move forward
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            // Last question answered, show results
            showResults();
        }
    }
});

function showResults() {
    document.getElementById('question-section').style.display = 'none';
    document.getElementById('result-section').classList.remove('hidden');
    document.querySelector('.button-group').style.display = 'none';

    const scorePercentage = Math.round((score / questions.length) * 100);
    const scoreText = document.getElementById('score-text');

    scoreText.innerHTML = 'You scored <strong>' + score + ' out of ' + questions.length + '</strong><br><strong>' + scorePercentage + '%</strong>';
}

document.getElementById('reset-btn').addEventListener('click', function() {
    document.getElementById('question-section').style.display = 'block';
    document.querySelector('.button-group').style.display = 'flex';
    initQuiz();
});

// Initialize quiz on page load
window.addEventListener('DOMContentLoaded', function() {
    initQuiz();
});
