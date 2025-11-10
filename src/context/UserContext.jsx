import React, { createContext, useContext, useState } from 'react'
import axios from 'axios'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [profile, setProfile] = useState(null)
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(false)

  const updateProfile = async (profileData) => {
    try {
      setLoading(true)
      const response = await axios.put('/api/user/profile', profileData)
      setProfile(response.data.user)
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Profile update failed' 
      }
    } finally {
      setLoading(false)
    }
  }

  const submitSurvey = async (surveyData) => {
    try {
      setLoading(true)
      const response = await axios.post('/api/survey/submit', surveyData)
      setProfile(response.data.user)
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Survey submission failed' 
      }
    } finally {
      setLoading(false)
    }
  }

  const generateBio = async () => {
    try {
      setLoading(true)
      const response = await axios.post('/api/bio/generate')
      setProfile(response.data.user)
      return { success: true, aiBio: response.data.aiBio }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Bio generation failed' 
      }
    } finally {
      setLoading(false)
    }
  }

  const getMatches = async () => {
    try {
      setLoading(true)
      const response = await axios.post('/api/match/recommend')
      setMatches(response.data.matches)
      return { success: true, matches: response.data.matches }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to get matches' 
      }
    } finally {
      setLoading(false)
    }
  }

  const value = {
    profile,
    matches,
    loading,
    updateProfile,
    submitSurvey,
    generateBio,
    getMatches,
    setProfile
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}
