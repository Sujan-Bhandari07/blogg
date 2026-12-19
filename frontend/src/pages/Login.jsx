import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useCheckresetotpMutation, useLoginMutation, useRegisteruserMutation, useSendresetotpMutation } from '../services/Userapi.jsx'
import { setuser } from '../services/Userslice.jsx'
import '../styles/Login.css'


const Login = () => {








  const [isSignup, setIsSignup] = useState(false)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [showOtpInput, setShowOtpInput] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const otpInputs = useRef([])
  const navigate = useNavigate()

  // const[forgetemail,setforgetemail]=useState("")




  const dispatch =  useDispatch()
  const[register,{data:rd,isLoading:risl,isError:rise,error:re,isSuccess:riss}]= useRegisteruserMutation()

 const[login,{data:ld,isSuccess:liss,isError:lise,error:le,isLoading:lisl}]  =useLoginMutation()

 const[sendotp,{data:sendotpdata,isError:sendotpiserr ,error:sendotperr,isSuccess:sendotpsuccess,isLoading:sendotpisloading}]  =useSendresetotpMutation()

 const[verifyotp,{data:verifyotpdata,isError:verifyotpiserr,error:verifyotperr,isSuccess:verifyotpissuccess,isLoading:verifyotpisloading}]   =useCheckresetotpMutation()





  useEffect(() => {
    let tid;
    
    if (risl ) {
      tid = toast.loading('Processing...');
    }
    
    if (rise ) {
      toast.dismiss();
      toast.error(re?.data?.message);
    }
    
    if (riss )  {
      toast.dismiss();
      dispatch(setuser({success:true}))
      setFormData({
        fullname: '',
        username: '',
        email: '',
        password: ''
      })
      navigate("/")
      toast.success(rd?.message);
    }

    return () => {
      if (tid) {
        toast.dismiss(tid);
      }
    };
  }, [rise, risl, riss]);


useEffect(() => {
    let id;
    
    if (lisl ) {
      id = toast.loading('Processing...');
    }
    
    if (lise ) {
      toast.dismiss();
      toast.error(le?.data?.message);
    }
    
    if (liss )  {
      toast.dismiss();
      dispatch(setuser({success:true}))
      setFormData({
        fullname: '',
        username: '',
        email: '',
        password: ''
      })
      navigate("/")
      toast.success(ld?.message);
    }

    return () => {
      if (id) {
        toast.dismiss(id);
      }
    };
  }, [lise, lisl, liss]);





useEffect(() => {
    let tid;
    
    if (sendotpisloading ) {
      tid = toast.loading('Sending OTP...');
    }
    
    if (sendotpiserr ) {
      toast.dismiss(); // Dismiss all toasts first
      toast.error(sendotperr?.data?.message || 'Failed to send OTP');
    }
    
    if (sendotpsuccess )  {
      toast.dismiss(); // Dismiss all toasts first
      setShowOtpInput(true)
      toast.success(sendotpdata?.message);
    }

    return () => {
      if (tid) {
        toast.dismiss(tid);
      }
    };
  }, [sendotpiserr, sendotpisloading, sendotpsuccess, sendotperr, sendotpdata]);



useEffect(() => {
    let tid;
    
    if (verifyotpisloading ) {
      tid = toast.loading('Verifying OTP...');
    }
    
    if (verifyotpiserr ) {
      toast.dismiss();
      toast.error(verifyotperr?.data?.message);
    }
    
    if (verifyotpissuccess )  {
      toast.dismiss();
      dispatch(setuser({success:true}))
      navigate("/")
      toast.success(verifyotpdata?.message);
    }

    return () => {
      if (tid) {
        toast.dismiss(tid);
      }
    };
  }, [ verifyotpiserr, verifyotpisloading,verifyotpissuccess]);

  const [formData, setFormData] = useState({
    fullname: '',
    username: '',
    email: '',
    password: ''
  })

  useEffect(() => {
    if (showOtpInput && otpInputs.current[0]) {
      otpInputs.current[0].focus()
    }
  }, [showOtpInput])

  const handleOtpChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        otpInputs.current[index - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault()
      otpInputs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault()
      otpInputs.current[index + 1]?.focus()
    }
  }
  

  const handleOtpPaste = (e, currentIndex) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    
    if (!pastedData) return
    
    const newOtp = [...otp]
    let pasteIndex = 0
    
    // Fill from the current input position onwards
    for (let i = currentIndex; i < 6 && pasteIndex < pastedData.length; i++) {
      newOtp[i] = pastedData[pasteIndex]
      pasteIndex++
    }
    
    setOtp(newOtp)
    
    // Focus on the next empty box or the last filled box
    const nextFocusIndex = Math.min(currentIndex + pastedData.length, 5)
    otpInputs.current[nextFocusIndex]?.focus()
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e,formdata) => {
    e.preventDefault()
    if(isSignup){

      register(formdata)
    }
    if(!isSignup)
    {

      login(formdata)
    }
  }

  const handleForgotPassword = (e) => {
    e.preventDefault()
    if (!formData.email) {
      toast.error('Please enter your email address');
      return;
    }
    sendotp({email: formData.email})
  }

  const handleVerifyOtp = (e) => {
    e.preventDefault()
    const otpValue = otp.join('')
    verifyotp({otp:otpValue,email:formData.email})

  }

  return (
    <div className="login-page">
      <div className="login-container">
        <aside className="login-branding">
          <div className="branding-wordmark"><span>Q</span> quickblog</div>
          <div className="branding-content">
            <p className="branding-eyebrow">A LITTLE SPACE FOR BIG IDEAS</p>
            <h1>Good stories<br />stay with <em>us.</em></h1>
            <p>Read with curiosity. Write with purpose. Find the words and people that make you think.</p>
          </div>
          <div className="branding-footer">
            <span>READ · REFLECT · WRITE</span>
            <span className="branding-spark" aria-hidden="true">✳</span>
          </div>
          <div className="branding-orb branding-orb-one" aria-hidden="true" />
          <div className="branding-orb branding-orb-two" aria-hidden="true" />
        </aside>
        <section className="login-form-section">
          <div className="form-wrapper">
            {!showForgotPassword ? (
              <>
                <div className="form-header">
                  <p className="form-eyebrow">{isSignup ? 'START YOUR STORY' : 'WELCOME BACK'}</p>
                  <h2>{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
                  <p>{isSignup ? 'Join a thoughtful community of readers and writers.' : 'Pick up where your last good idea left off.'}</p>
                </div>

                <form onSubmit={(e)=>handleSubmit(e,formData)} className="auth-form">
                  {isSignup && (
                    <>
                      <div className="form-group">
                        <label htmlFor="fullname">Full Name</label>
                        <input
                          type="text"
                          id="fullname"
                          name="fullname"
                          placeholder="John Doe"
                          value={formData.fullname}
                          onChange={handleInputChange}

                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                          type="text"
                          id="username"
                          name="username"
                          placeholder="johndoe"
                          value={formData.username}
                          onChange={handleInputChange}

                        />
                      </div>
                    </>
                  )}

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {!isSignup && (
                    <div className="form-options">
                      <button
                        type="button"
                        className="forgot-password-link"
                        onClick={() => setShowForgotPassword(true)}
                      >
                        Forgot Password?
                      </button>
                    </div>
                  )}

                  <button disabled={risl || lisl} type="submit" className="submit-btn">
                    {risl || lisl ? 'One moment…' : isSignup ? 'Create your account' : 'Sign in'}
                  </button>
                </form>

                <div className="form-footer">
                  <p>
                    {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button
                      type="button"
                      className="toggle-form-btn"
                      onClick={() => setIsSignup(!isSignup)}
                    >
                      {isSignup ? 'Login' : 'Sign Up'}
                    </button>
                  </p>
                </div>
              </>
            ) : showOtpInput ? (
              <>
                <div className="form-header">
                  <p className="form-eyebrow">ACCOUNT RECOVERY</p>
                  <h2>Check your inbox</h2>
                  <p>Enter the 6-digit code sent to {formData.email}</p>
                </div>

                <form onSubmit={handleVerifyOtp} className="auth-form">
                  <div className="otp-container">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => (otpInputs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={(e) => handleOtpPaste(e, index)}
                        className="otp-input"
                      />
                    ))}
                  </div>

                  <button type="submit" className="submit-btn">
                    Verify OTP
                  </button>
                </form>

                <div className="form-footer">
                  <p>
                    <button
                      type="button"
                      className="toggle-form-btn"
                      onClick={() => {
                        setShowOtpInput(false)
                        setShowForgotPassword(false)
                        setOtp(['', '', '', '', '', ''])
                      }}
                    >
                      ← Back to Login
                    </button>
                  </p>
                  <p style={{ marginTop: '1rem' }}>
                    Didn't receive code?{' '}
                    <button
                      type="button"
                      className="toggle-form-btn"
                      onClick={(e) => {handleForgotPassword(e)



                      }}
                    >
                      Resend OTP
                    </button>
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="form-header">
                  <p className="form-eyebrow">ACCOUNT RECOVERY</p>
                  <h2>Reset your password</h2>
                  <p>Enter the email address linked to your account and we’ll send a reset code.</p>
                </div>

                <form onSubmit={handleForgotPassword} className="auth-form">
                  <div className="form-group">
                    <label htmlFor="reset-email">Email Address</label>
                    <input
                      type="email"
                      id="reset-email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <button type="submit" className="submit-btn">
                    Send OTP
                  </button>
                </form>

                <div className="form-footer">
                  <p>
                    <button
                      type="button"
                      className="toggle-form-btn"
                      onClick={() => setShowForgotPassword(false)}
                    >
                      ← Back to Login
                    </button>
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Login