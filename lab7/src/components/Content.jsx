import React from 'react';

const birthColors = [
  { backgroundColor: '#118f8f', color: '#000000' },
  { backgroundColor: '#f5f511', color: '#1111f5' }
];

const educationColors = [
  { backgroundColor: '#1111f5', color: '#f5f511' },
  { backgroundColor: '#000000', color: '#118f8f' }
];

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      birthClicks: 0,
      educationClicks: 0
    };
    this.handleBirthClick = this.handleBirthClick.bind(this);
    this.handleEducationClick = this.handleEducationClick.bind(this);
  }

  handleBirthClick() {
    this.setState((state) => ({ birthClicks: state.birthClicks + 1 }));
  }

  handleEducationClick() {
    this.setState((state) => ({ educationClicks: state.educationClicks + 1 }));
  }

  getStyle(colors, clicks) {
    if (clicks === 0) {
      return {};
    }
    return colors[(clicks - 1) % colors.length];
  }

  render() {
    const { birthClicks, educationClicks } = this.state;

    return (
      <main>
        <p
          className="clickable"
          style={this.getStyle(birthColors, birthClicks)}
          onClick={this.handleBirthClick}
        >
          Дата і місце народження: 13 листопада 2006 року, м. Суми.
        </p>

        <p
          className="clickable"
          style={this.getStyle(educationColors, educationClicks)}
          onClick={this.handleEducationClick}
        >
          Освіта: школа №10, м. Суми; НТУУ «КПІ ім. Ігоря Сікорського», група ІМ-42.
        </p>

        <p>Мої хобі:</p>
        <ul>
          <li>Фотографія</li>
          <li>Йога</li>
          <li>Кулінарія</li>
        </ul>

        <p>Улюблені фільми:</p>
        <ol>
          <li>«1+1», 2011</li>
          <li>«Інтерстеллар», 2014</li>
          <li>«Ла-Ла Ленд», 2016</li>
        </ol>

        <p>
          Найулюбленіше місто, де я бувала, — <b>Больяско</b> (Італія). Це невелике приморське
          містечко в регіоні Лігурія, на узбережжі Лігурійського моря, яке входить до метрополійного
          міста Генуя і розташоване на південний схід від неї. Больяско межує з Генуєю, Пьєве-Лігуре
          та Сорі.
        </p>
      </main>
    );
  }
}

export default Content;
