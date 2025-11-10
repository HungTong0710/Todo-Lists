import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import DashboardIcon from '@mui/icons-material/Dashboard'
import VpnLockIcon from '@mui/icons-material/VpnLock'
import AddToDriveIcon from '@mui/icons-material/AddToDrive'
import BoltIcon from '@mui/icons-material/Bolt'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import Button from '@mui/material/Button'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import Tooltip from '@mui/material/Tooltip'
import { capitalizeFirstLetter } from '~/utils/formatters'
import avatar from '~/assets/avatar.jpg'
const MENU_STYLE = {
  color: 'white', border: 'none', bgcolor: 'transparent', paddingX: '5px', borderRadius: '4px',
  '& .MuiSvgIcon-root': {
    color: 'white'
  },
  '&:hover': {
    bgcolor: 'primary.50'
  }
}
function BoardBar({ board }) {
  return (
    <Box sx ={{
      width: '100%',
      height: (theme) => theme.trello.boardBarHeight,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingX: 2,
      gap: 2,
      overflow: 'auto',
      bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#34495e' : '#1976d2')
    }}
    >
      <Box sx={{display: 'flex', alignItems:'center', gap: 2}}>
        <Chip
          icon={<DashboardIcon />}
          label={board?.title}
          clickable
          sx={ MENU_STYLE }
        />
        <Chip
          icon={<VpnLockIcon />}
          label={capitalizeFirstLetter(board?.type)}
          clickable
          sx={ MENU_STYLE }
        />
        <Chip
          icon={<AddToDriveIcon />}
          label="Add to Google Drive"
          clickable
          sx={ MENU_STYLE }
        />
        <Chip
          icon={<BoltIcon />}
          label="Automation"
          clickable
          sx={ MENU_STYLE }
        />
        <Chip
          icon={<FilterAltIcon />}
          label="Filters"
          clickable
          sx={ MENU_STYLE }
        />
      </Box>
      <Box sx={{display: 'flex', alignItems:'center', gap: 2}}>
        <Button 
          variant="outlined" 
          startIcon={<PersonAddIcon />}
          sx={{color:'white', borderColor: 'white', '&:hover': {borderColor: 'white'}}}
        >
          Invite
        </Button>
        <AvatarGroup
          max={7}
          sx={{
            gap: '10px',
            '& .MuiAvatar-root': {
              width: '34px',
              height: '34px',
              fontSize: '16px',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              '&:first-of-type': { bgcolor: '#a4b0be'}
            }
          }}

        >
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
          <Tooltip title="Hung Tong">
            <Avatar
              alt="Hung Tong"
              src={avatar}
            />
          </Tooltip>
        </AvatarGroup>
      </Box>
    </Box>
  )
}

export default BoardBar
