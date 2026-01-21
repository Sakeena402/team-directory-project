<cfcomponent output="false">

  <cffunction name="handle"
              access="public"
              returntype="struct">

    <cfargument name="exception" required="true">

    <cfreturn {
      success = false,
      message = "Internal server error",
      detail = arguments.exception.message
    } />

  </cffunction>

</cfcomponent>
