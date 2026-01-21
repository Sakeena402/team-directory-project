<cfcomponent output="false">

  <cfset errorHandler = createObject("component", "errors.ErrorHandler")>

  <!--- CORS helper --->
  <cffunction name="setCORS">
    <cfheader name="Access-Control-Allow-Origin" value="*" />
    <cfheader name="Access-Control-Allow-Methods" value="GET, POST, OPTIONS" />
    <cfheader name="Access-Control-Allow-Headers" value="Content-Type" />
  </cffunction>

  <!--- Utility: Convert query to array of structs --->
  <cffunction name="queryToArray" access="private">
    <cfargument name="q" required="true">
    <cfset var result = [] />
    <cfloop query="arguments.q">
      <cfset arrayAppend(result, {
        ID = q.ID,
        FIRSTNAME = q.FirstName,
        LASTNAME = q.LastName,
        ROLE = q.Role
      }) />
    </cfloop>
    <cfreturn result />
  </cffunction>

  <!--- GET ALL --->
  <cffunction name="getAll" access="remote" returnformat="json" httpmethod="GET">
    <cfset setCORS() />
    <cftry>
      <cfquery name="qEmployees" datasource="#application.datasource#">
        SELECT ID, FirstName, LastName, Role
        FROM Employees
        ORDER BY FirstName
      </cfquery>

      <cfreturn {
        success = true,
        data = queryToArray(qEmployees)
      } />

    <cfcatch>
      <cfreturn errorHandler.handle(cfcatch)>
    </cfcatch>
    </cftry>
  </cffunction>

  <!--- SEARCH --->
  <cffunction name="search" access="remote" returnformat="json" httpmethod="GET">
    <cfargument name="q" type="string" required="true">
    <cfset setCORS() />
    <cftry>
      <cfquery name="qSearch" datasource="#application.datasource#">
        SELECT ID, FirstName, LastName, Role
        FROM Employees
        WHERE UPPER(FirstName) LIKE <cfqueryparam value="%#UCase(arguments.q)#%" cfsqltype="cf_sql_varchar">
           OR UPPER(LastName) LIKE <cfqueryparam value="%#UCase(arguments.q)#%" cfsqltype="cf_sql_varchar">
      </cfquery>

      <cfreturn {
        success = true,
        data = queryToArray(qSearch)
      } />

    <cfcatch>
      <cfreturn errorHandler.handle(cfcatch)>
    </cfcatch>
    </cftry>
  </cffunction>

  <!--- CREATE --->
  <cffunction name="create" access="remote" returnformat="json" httpmethod="POST">
    <cfargument name="FirstName" required="true">
    <cfargument name="LastName" required="true">
    <cfargument name="Role" required="true">
    <cfset setCORS() />

    <cfquery datasource="#application.datasource#">
      INSERT INTO Employees (FirstName, LastName, Role)
      VALUES (
        <cfqueryparam value="#arguments.FirstName#" cfsqltype="cf_sql_varchar">,
        <cfqueryparam value="#arguments.LastName#" cfsqltype="cf_sql_varchar">,
        <cfqueryparam value="#arguments.Role#" cfsqltype="cf_sql_varchar">
      )
    </cfquery>

    <cfreturn { success = true } />
  </cffunction>

  <!--- DELETE --->
  <cffunction name="delete" access="remote" returnformat="json" httpmethod="POST">
    <cfargument name="ID" type="numeric" required="true">
    <cfset setCORS() />

    <cfquery datasource="#application.datasource#">
      DELETE FROM Employees
      WHERE ID = <cfqueryparam value="#arguments.ID#" cfsqltype="cf_sql_integer">
    </cfquery>

    <cfreturn { success = true } />
  </cffunction>

</cfcomponent>
