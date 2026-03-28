export const roles_options = [
    { 
      id: 'owner', 
      title: 'Owner', 
      description: 'Full control of the account, including adding/removing users and performing all transactions.' 
    },
    { id: 'manager', 
      title: 'Manager', 
      description: 'Perform all financial transactions and manage employees. Cannot manage owners.' 
    },
    { id: 'employee', 
      title: 'Employee', 
      description: 'View-only access to reports and dashboards. Cannot perform transactions.' 
    },
  ]