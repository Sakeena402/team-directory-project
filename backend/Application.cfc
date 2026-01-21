<cfcomponent> 
<!--- Basic App Settings ---> 

<cfset this.name = "TeamDirectoryApp"> 

<cfset this.applicationTimeout = createTimeSpan(1,0,0,0)> <cfset this.sessionManagement = false>
 
 <!--- Runs once when app starts --->
  <cffunction name="onApplicationStart" returntype="boolean"> 
  <cfset application.datasource = "teamDB"> <cfreturn true> </cffunction>
 
  <!--- Required so CF knows app exists ---> 
  
  <cffunction name="onRequestStart"> </cffunction> 
  </cfcomponent>