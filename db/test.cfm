<cfquery name="qEmployees" datasource="teamDB">
  SELECT * FROM Employees
</cfquery>

<cfdump var="#qEmployees#">
