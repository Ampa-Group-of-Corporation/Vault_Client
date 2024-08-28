import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import { keyframes, styled } from '@mui/material/styles';

// Keyframe animations
const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`;

// Styled TextField component
const StyledTextField = styled(TextField)(({ hasError, isShaking }) => ({
  border: `1px solid ${hasError ? 'red' : '#ccc'}`,
  animation: isShaking ? `${shake} 0.1s` : 'none',
  borderRadius: 4,
  margin: 4,
}));

// Modal styles
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#ffffff',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const OtpConfirmation = () => {
  const [open, setOpen] = React.useState(false);
  const [timer, setTimer] = React.useState(120);
  const [otp, setOtp] = React.useState(['', '', '', '']);
  const [isTimerRunning, setIsTimerRunning] = React.useState(true);
  const [isOtpIncorrect, setIsOtpIncorrect] = React.useState(false);
  const inputRefs = React.useRef([]);

  const handleOpen = () => {
    setOpen(true);
    setTimer(120);
    setIsTimerRunning(true);
    setIsOtpIncorrect(false);
    setOtp(['', '', '', '']);
  };

  const handleClose = () => setOpen(false);

  React.useEffect(() => {
    if (!open || !isTimerRunning) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 0) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [open, isTimerRunning]);

  const handleChange = (event, index) => {
    const { value } = event.target;
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // If all inputs are cleared, remove the red highlight
    if (newOtp.every(val => val === '')) {
      setIsOtpIncorrect(false);
    }

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1].focus();
    }

    if (index === otp.length - 1 && value) {
      setTimeout(() => {
        verifyOtp(newOtp);
      }, 100);
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const verifyOtp = (enteredOtp) => {
    const isValidOtp = enteredOtp.join('') === '1234'; // Replace '1234' with the correct OTP
    if (isValidOtp) {
      handleClose();
      alert('OTP Verified Successfully!');
    } else {
      setIsOtpIncorrect(true);

      setTimeout(() => {
        // Keep the red border, but stop the shaking after 0.5 seconds
        setIsOtpIncorrect(true);
      }, 500);
    }
  };

  const handleResendClick = () => {
    setTimer(120);
    setIsTimerRunning(true);
    setIsOtpIncorrect(false);
    setOtp(['', '', '', '']);
    inputRefs.current[0].focus(); // Focus on the first input
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant="h5" component="h2" gutterBottom>
            OTP Verification
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            {[0, 1, 2, 3].map((index) => (
              <StyledTextField
                key={index}
                id={`otp-input-${index}`}
                value={otp[index]}
                onChange={(event) => handleChange(event, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                hasError={isOtpIncorrect}
                isShaking={isOtpIncorrect && otp.some(val => val !== '')}
                sx={{ width: '45px', mr: 1 }}
                inputProps={{ maxLength: 1 }}
                variant="outlined"
                size="small"
                inputRef={(el) => (inputRefs.current[index] = el)}
              />
            ))}
          </Box>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 2, color: timer <= 0 ? 'red' : 'inherit' }}
          >
            {timer <= 0 ? 'Timeout' : `Time remaining: ${formatTime(timer)}`}
          </Typography>
          {timer <= 0 && (
            <Button
              variant="contained"
              color="primary"
              onClick={handleResendClick}
              sx={{ mt: 2 }}
            >
              Resend
            </Button>
          )}
        </Box>
      </Modal>
    </div>
  );
};

export default OtpConfirmation;
