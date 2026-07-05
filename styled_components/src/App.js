import logo from './logo.svg';
import './App.css';
import styled from 'styled-components'

const Button = styled.button`
  background-color: ${(props) => (props.primary ? 'blue' : 'gray')};
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;

  &:hover{
  background-color: ${(props) => (props.primary ? 'darkblue' : 'darkgray')};
}
`;

const Box = styled.div`
  width: 200px;
  height: 200px;
  background-color: ${(props) => props.bg || 'tomato'};
`;

const App = () => {
  return (
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <Button primary>Primary Button</Button>
      <Button>Secondary Button</Button>

      <Box bg="lightblue"/>
    </div>
  );
};

export default App