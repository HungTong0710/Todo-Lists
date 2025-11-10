import Container from '@mui/material/Container'
import BoardBar from './BoardBar/BoardBar'
import AppBar from "~/components/AppBar/AppBar.jsx"
import {mockData} from "~/apis/mock-data.js";
import TodoPage from './BoardContent/TodoPage';
function Board() {
  return (
    <Container disableGutters maxWidth={false} sx={{height:'100vh'}}>
      <AppBar />
      <BoardBar board={mockData?.board}/>
      <TodoPage />
    </Container>
  )

}

export default Board
