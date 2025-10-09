import { toast } from "react-toastify"

export const loadInstallationData = () => {
  try {
    const data = localStorage.getItem('installation')
    return data ? JSON.parse(data) : []
  } catch (err) {
    console.log(err)
    return []
  }
}

export const updatedInstallationData = (app) => {
  const installation = loadInstallationData()

  try {
    const isDuplicate = installation.some(p => p.id === app.id)
    if (isDuplicate) return toast(`${app.title}  already Installed`)
    const updatedInstallation = [...installation, app]
    localStorage.setItem('installation', JSON.stringify(updatedInstallation))
    toast.success(`${app.title} installed successfully!`);
  } catch (err) {
    console.log(err)
  }
}


export const removeFromInstallation = (id) => {
  const installation = loadInstallationData()
  try {
    const updatedInstallation= installation.filter(p => p.id !== id)
    localStorage.setItem('installation', JSON.stringify(updatedInstallation))
  } catch (err) {
    console.log(err)
  }
}