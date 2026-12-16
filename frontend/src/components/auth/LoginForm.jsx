
import React, { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'


import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { LoaderCircle } from 'lucide-react'
import { useNavigate } from 'react-router'

import { useMutation } from '@tanstack/react-query'
import api from '@/lib/api/apiClient'

import { extractErrorMessages } from '../../util/errorUtils'
import useAuthStore from '@/lib/store/authStore'
// import useAuthStore from '../../lib/store/authStore'

const LoginForm = () => {

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  
  const {setAuth }= useAuthStore()

  //state from values
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  })

  const [error, setError] = useState(null)



  const handleInputChange = (e) => {
    const { name, value } = e.target

    setFormValues({
      ...formValues,
      [name]: value
    })
  }
    const loginMutation = useMutation({
     mutationFn: async (credential) => {
      const response = await api.post(
        '/auth/login',
        credential
      )
      console.log("response", response)
      return response.data
     },

     onSuccess: (data) => {
      console.log(" data rceived", data)

      //Todo handle token
      if(data.token){
        const user = data.user;
        const token = data.token

        setAuth(user, token);

        navigate('/dashboard');
      }


      // navigate('/dashboard')
    },

    onError: (error) => {
      console.error("err", error)
      setError(extractErrorMessages(error))
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    if (
      
      !formValues.email ||
      !formValues.password 
    ) {
      setError('All fields are required')
      return
    }


    loginMutation.mutate({
      email: formValues.email,
      password: formValues.password
    })
  }

  return (
    <Card className="w-full border-border">

      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl text-center">
          Sign in
        </CardTitle>

        <CardDescription className={"text-center"}>
          Enter your credential access your account
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>

        <CardContent className="space-y-4 pb-2">

           {error && (
            <div className='p-3 bg-destructive/10 text-destructive text-sm rounded-md'>
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Email
            </label>

            <Input
              name="email"
              type="email"
              placeholder="name@example.com"
              required
              onChange={handleInputChange}
              value={formValues.email}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Password
            </label>

            <Input
              name="password"
              type="password"
              placeholder="******"
              required
              value={formValues.password}
              onChange={handleInputChange}
            />
          </div>

          <div className='py-4'>
            <Button
              type="submit"
              disabled={isLoading}
              className={"w-full cursor-pointer"}
            >
              {isLoading ? (
                <span className='flex items-center gap-2'>
                  <LoaderCircle className="animate-spin size-4" />
                  Login account...
                </span>
              ) : (
                "Login Account"
              )}
            </Button>
          </div>

        </CardContent>

        <CardFooter className="flex justify-center pt-4 pb-4">
          <div className="text-center text-sm">
            Don't have account?{' '}

            <a
              onClick={() => navigate('/register')}
              className="text-primary cursor-pointer"
            >
              Sign up
            </a>
          </div>
        </CardFooter>

      </form>

    </Card>
  )
}

export default LoginForm
