import React from 'react';
import './App.css';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';

 function app()
 {
    return(
    <div className="App">
      <h1>Ticket Management System</h1>
      <TicketForm />
      <TicketList />
    </div>
 );
}
export default app;
