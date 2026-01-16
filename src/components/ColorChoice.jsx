import '../App.css';
import './ColorChoice.css';
import colorData from '../data/colors.json';
import PropTypes from 'prop-types';

const ColorChoice = ({ name, color, onClickColor }) => {
  const clickColor = (event) => {
    const newColor = event.target.value;
    onClickColor(name, newColor);
  };

  const colorButtons = colorData.map((color) => {
    return (
      <button
        key={color.emoji}
        value={color.cssClassName}
        onClick={clickColor}
      >{color.emoji}</button>);
  });

  return (
    <section className='color-selector'>
      <h3 className={color}>{name}'s color:</h3>
      <section className='buttons'>
        {colorButtons}
      </section>
    </section>
  );
};

ColorChoice.propTypes = {
  name: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  onClickColor: PropTypes.func.isRequired
};

export default ColorChoice;