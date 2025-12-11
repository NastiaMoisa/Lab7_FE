// components/Content.js - Class component implementation
import React, { Component } from 'react';
import '../style.css';

class Content extends Component {
  constructor(props) {
    super(props);
    // State to manage colors for interactive elements
    this.state = {
      hobby1Color: { bg: '', text: '' },
      hobby2Color: { bg: '', text: '' }
    };
  }

  // Function to generate random hex color
  getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  // Task 1: Click handler for element #5 (getElementById logic)
  // Element "Малювання" is the 5th element in the list
  handleHobby1Click = () => {
    // On each click, set new random colors for background and text
    this.setState({
      hobby1Color: {
        bg: this.getRandomColor(),
        text: this.getRandomColor()
      }
    });
  };

  // Task 1: Click handler for element #6 (querySelector logic)
  // Element "Походи" is the 6th element in the list (next after #5)
  handleHobby2Click = () => {
    // On each click, set new random colors for background and text
    this.setState({
      hobby2Color: {
        bg: this.getRandomColor(),
        text: this.getRandomColor()
      }
    });
  };

  render() {
    const { hobby1Color, hobby2Color } = this.state;
    
    return (
      <div>
        {/* Original HTML structure preserved */}
        <p id="birth">
          Дата та місце народження: 20 серпня 2005 року, м. Біла Церква, Україна.
        </p>
        
        <p id="education">
          Освіта: Білоцерківська школа №16, КПІ ім. Сікорського
        </p>

        <h4 id="hobby-header">Моє хобі:</h4>
        <ul>
          {/* Element #5 - changes color on each click (getElementById logic) */}
          <li 
            id="hobby1" 
            onClick={this.handleHobby1Click}
            className="interactive-element"
            style={{
              backgroundColor: hobby1Color.bg,
              color: hobby1Color.text
            }}
          >
            Малювання
          </li>
          
          {/* Element #6 - changes color on each click (querySelector logic) */}
          <li 
            id="hobby2"
            onClick={this.handleHobby2Click}
            className="interactive-element"
            style={{
              backgroundColor: hobby2Color.bg,
              color: hobby2Color.text
            }}
          >
            Походи
          </li>
          <li id="hobby3">Рукоділля</li>
        </ul>

        <h4 id="books-header">Мої улюблені книги / фільми:</h4>
        <ol>
          <li id="book1">«Нудота», Жан-Поль Сартр</li>
          <li id="book2">«Флеш Гордон», 1980</li>
          <li id="book3">«Факультет», 1998</li>
        </ol>

        <h4 id="city-header">Моє улюблене місто</h4>
        <p id="city">
          Львів — місто з особливою атмосферою, яким більш ніж пів тисячоліття правили королі.
          Це місто кави, місто тисячі левів, місто джазу, дощу, шоколаду, терас і пристрасного танго.
        </p>
      </div>
    );
  }
}

export default Content;