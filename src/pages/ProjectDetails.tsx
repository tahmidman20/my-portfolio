import { useParams, Navigate } from 'react-router-dom'
import ProjectDetailsComponent from '../components/ProjectDetailsComponent'
import { projectsData } from '../data/projects'

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>()
  const project = projectsData.find(p => p.id === parseInt(id || '0'))

  if (!project) {
    return <Navigate to="/" replace />
  }

  return <ProjectDetailsComponent project={project} />
}

export default ProjectDetails