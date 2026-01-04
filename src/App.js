// import React, { useState } from 'react';

// function StudentGrades() {
//   const [nom, setNom] = useState('');
//   const [prenom, setPrenom] = useState('');
//   const [groupe, setGroupe] = useState('');
//   const [notes, setNotes] = useState({});
//   const [showTable, setShowTable] = useState(false); // State to control table visibility
  
//   const defaultModules = {
//     'dev': ['py', 'js', 'php'],
//     'gst': ['micro', 'macro'],
//   };

//   const handleInputChange = (e) => { 
//     const { name, value } = e.target; //const name = e.target.name;  const value = e.target.value;
//     if (name === 'nom') {
//       setNom(value);
//     } else if (name === 'prenom') {
//       setPrenom(value);
//     }
//   };

//   const handleSelectGroup = (e) => {
//     const selectedGroup = e.target.value;
//     const initialNotes = {};

//     defaultModules[selectedGroup]?.forEach((module) => { //'?.' to check if grp is defined 
//       initialNotes[module] = '';  //const initialNotes = {'module' : ''}
//     });

//     setGroupe(selectedGroup);
//     setNotes(initialNotes);
//     setShowTable(false); // Reset the table visibility when the group is changed
//   };

//   const handleSaveGrade = () => {
//     setShowTable(true);
//   };

//   return (
//     <div>
//       <h1>Student Grades</h1>

//       {/* Input fields for name and surname */}
//       Nom:<input
//         type="text"
//         name="nom"
//         value={nom}
//         onChange={handleInputChange}
//       /><br/>

//       Prenom:
//       <input
//         type="text"
//         name="prenom"
//         value={prenom}
//         onChange={handleInputChange}
//       /><br/>

//       {/* Dropdown for selecting a group */}
//       Groupe:
//       <select name="groupe" value={groupe} onChange={handleSelectGroup} >
//         <option value="">Select a group</option>
//         <option value="dev">dev</option>
//         <option value="gst">gst</option>
//       </select><br/>

//       {/* If a group is selected -> display modules and grades input */}
//       {groupe && (
//         <>
//           <h2>Modules</h2>
//           {defaultModules[groupe].map((module) => (
//             <div>
//               {module}:
//               <input
//                 type="text"
//                 placeholder="Enter grade"
//                 value={notes[module] || ''}
//                 onChange={(e) => {
//                   const newNotes = { ...notes };
//                   newNotes[module] = e.target.value;
//                   setNotes(newNotes);
//                 }}
//               />
//             </div>
//           ))}
//           <button onClick={handleSaveGrade}>Save Grades</button>
          
//           {/* Display the table if showTable is true */}
//           {showTable && (
//             <>
//               <h2>Grades</h2>
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Module</th>
//                     <th>Note</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {defaultModules[groupe].map((module) => (
//                     <tr>
//                       <td>{module}</td>
//                       <td>{notes[module]}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default StudentGrades;


//! classes 


import React, { Component } from "react";

class TpStagiaireNote extends Component {
  constructor(props) {
    super(props);

    // Initialize the component's state
    this.state = {
      // Stagiaire represents student information
      stagiaire: {
        nom: '',
        prenom: '',
        groupe: '',
      },

      // uneNote represents a single note entry
      uneNote: {
        module: '',
        note: 0,
      },

      // listeNotes stores a list of notes
      listeNotes: [],

      // resultat stores the calculated average and admission status
      resultat: {
        moyenne: 0,
        admisOuNon: '', // Changed from 'adminOuNon' to 'admisOuNon'
      },

      likes : 0,
    };

    // Available group options and module options
    this.groupes = ['groupe1', 'groupe2', 'groupe3'];
    this.modules = ['module1', 'module2'];
    
    // Initialize the totalNote variable
    this.totalNote = 0;
  }

  //? functions 
  
  // Handle input changes for student information
  getValue = (event) => {
    // console.log(event);
    // console.log(event.target);
    // console.log(event.target.name);
    // console.log(event.target.value);

    this.setState({
      stagiaire: {
        ...this.state.stagiaire,
        [event.target.name]: event.target.value,
      },
    });
  };

  // Handle input changes for note entry
  getNote = (event) => {
    this.setState({
      uneNote: {
        ...this.state.uneNote,
        [event.target.name]: event.target.value,
      },
    });
  };

  // Add a new note to the list and calculate the average
  ajouter = () => {

    this.totalNote += parseFloat(this.state.uneNote.note);
    let Vmoyen = this.totalNote / (1 + this.state.listeNotes.length);
    let etat = Vmoyen >= 10 ? "Admis" : "Non Admis"; 

    // Update the state with the new note and calculated average

    this.setState({
      listeNotes : [
      ...this.state.listeNotes,
      this.state.uneNote], // appends uneNote listeNotes

      resultat: {
        moyenne: Vmoyen,
        admisOuNon: etat,
      },
    });
    console.log(this.state.listeNotes);
  };

  //? JSX 
  
  render() {
    return (
      <div>
        <table>
          {/* Input fields for student information */}
          <tr>
            <td>Nom</td>
            <td>
              <input type="text" name="nom" onChange={this.getValue} />
            </td>
          </tr>
          <tr>
            <td>Prénom</td>
            <td>
              <input type="text" name="prenom" onChange={this.getValue} />
            </td>
          </tr>
          <tr>
            <td>Groupe</td>
            <td>
              {/* Dropdown for selecting a group */}
              <select name="groupe" onChange={this.getValue}>
                {this.groupes.map((g) => {
                  return (<option key={g}>{g}</option>)
                })}
              </select>
            </td>
          </tr>

          {/* Dropdown for selecting a module */}
          <tr>
            <td>Module</td>
            <td>
              <select name="module" onChange={this.getNote}>
                {this.modules.map((m) => {
                  return <option key={m}>{m}</option>;
                })}
              </select>
            </td>
          </tr>
          <tr>
            <td>Note</td>
            <td>
              {/* Input field for entering a note */}
              <input type="number" name="note" onChange={this.getNote} />
            </td>
          </tr>

          <tr>
            <td></td>
            <td>
              {/* Button to add a new note */}
              <input
                type="button"
                value="Ajouter "
                onClick={this.ajouter}
              />
            </td>
          </tr>
        </table>

        {/* Display student information */}
        <div>
          Nom: {this.state.stagiaire.nom}<br />
          Prénom: {this.state.stagiaire.prenom}<br />
          Groupe: {this.state.stagiaire.groupe}<br />
        </div>
        <div>
          <h3>Les notes</h3>
          <table>
            <tr>
              <th>Module</th>
              <th>Note</th>
            </tr>
            {/* Display the list of notes */}
            {this.state.listeNotes.map((n, index) => {
              return (
                <tr key={index}>
                  <td>{n.module}</td>
                  <td>{n.note}</td>
                </tr>
              )
            })}
          </table>
        </div>
        <div>
          <h2>
            Moyenne: {this.state.resultat.moyenne}
            <i>{this.state.resultat.admisOuNon}</i>
          </h2>

          <button  
            onClick={() => {
            this.setState ((prevState) => ({
              likes : prevState.likes + 1
            }));
            }}>
            likes : {this.state.likes} 
          </button>
        </div>
      </div>
    );
  }
}

export default TpStagiaireNote;



