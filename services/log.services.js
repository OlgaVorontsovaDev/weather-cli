import chalk from 'chalk';
import dedent from 'dedent-js';

const printError = (error) => {
  console.error(`${chalk.bgRed(' ERROR: ')} ${error}`);
};

const printSuccess = (message) => {
  console.log(`${chalk.bgGreen(' SUCCESS: ')} ${message}`);
};

const printHelp = () => {
  console.log(
    dedent`
	${chalk.bgCyan(' HELP: ')}
	Без параметров - вывод погоды
	-s [CITY] - для установки города
	-h - для вывода подсказки
	-t [API_KEY] - для сохранения токена
	`
  );
};

const printWeather = (result, icon) => {
  console.log(
    dedent`
	${chalk.bgYellow(' WEATHER: ')} Погода в городе ${result.name}
	${icon}  ${result.weather[0].description}
	Температура: ${Math.ceil(result.main.temp)} (ощущается как ${Math.ceil(result.main.feels_like)})
	Скорость ветра: ${Math.ceil(result.wind.speed)}м/с
	Влажность: ${Math.ceil(result.main.temp)}%
	`
  );
};

export { printError, printSuccess, printHelp, printWeather };
