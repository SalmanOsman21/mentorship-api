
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

const RegisterForm = () => {

  const navigate = useNavigate()

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const [error, setError] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target

    setFormValues({
      ...formValues,
      [name]: value
    })
  }

  const registerMutation = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post(
        '/auth/register',
        userData
      )
      console.log("response", response)
      return response.data
    },

    onSuccess: (data) => {
      console.log("success data", data)

      navigate('/login')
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
      !formValues.name ||
      !formValues.email ||
      !formValues.password ||
      !formValues.confirmPassword
    ) {
      setError('All fields are required')
      return
    }

    if (formValues.password !== formValues.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    registerMutation.mutate({
      name: formValues.name,
      email: formValues.email,
      password: formValues.password
    })
  }

  return (
    <Card className="w-full border-border">

      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl text-center">
          Create an account
        </CardTitle>

        <CardDescription className={'text-centerc'}>
          Enter your details to register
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
              Full Name
            </label>

            <Input
              name="name"
              placeholder="john doe"
              required
              value={formValues.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Email
            </label>

            <Input
              name="email"
              type="email"
              placeholder="name@example.com"
              required
              value={formValues.email}
              onChange={handleInputChange}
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

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Confirm password
            </label>

            <Input
              name="confirmPassword"
              type="password"
              placeholder="******"
              required
              value={formValues.confirmPassword}
              onChange={handleInputChange}
            />
          </div>

          <div className='py-4'>
            <Button
              type="submit"
              disabled={registerMutation.isPending}
              className="w-full cursor-pointer"
            >
              {registerMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <LoaderCircle className="animate-spin size-4" />
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </Button>
          </div>

        </CardContent>

        <CardFooter className="flex justify-center pt-4 pb-4">
          <div className="text-center text-sm">
            Already have an account?{' '}
            <a
              onClick={() => navigate('/login')}
              className="text-primary cursor-pointer"
            >
              Sign in
            </a>
          </div>
        </CardFooter>

      </form>

    </Card>
  )
}

export default RegisterForm
