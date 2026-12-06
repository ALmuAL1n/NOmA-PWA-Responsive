import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Bell,
  BookPlus,
  BookMarked,
  BookOpen,
  Bookmark,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CloudUpload,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileStack,
  FileText,
  Filter,
  FolderOpen,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Library,
  LockKeyhole,
  LogOut,
  Mail,
  Menu,
  Megaphone,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings,
  Shield,
  ShieldCheck,
  Trash2,
  Sparkles,
  Sun,
  Moon,
  Users,
  UserCheck,
  UserCog,
  UserRound,
  UserX,
  X,
  type LucideIcon,
} from 'lucide-react'
import '../App.css'

type Language = 'fa' | 'en'
type View = 'dashboard' | 'courses' | 'library' | 'announcements' | 'profile' | 'admin' | 'course'
type AuthMode = 'login' | 'register' | null
type UploadType = 'notes' | 'assignment' | 'slides' | 'sample'
type AdminTab = 'overview' | 'courses' | 'materials' | 'students' | 'announcements' | 'access'
type StudentStatus = 'pending' | 'active' | 'suspended'

type Student = {
  id: string
  name: string
  studentId: string
  email: string
  major: string
  status: StudentStatus
  joined: string
}

type Announcement = {
  id: number
  tagFa: string
  tagEn: string
  titleFa: string
  titleEn: string
  bodyFa: string
  bodyEn: string
  dateFa: string
  dateEn: string
  tone: 'blue' | 'violet' | 'green'
}

type ActivityItem = { id: string; fa: string; en: string; timeFa: string; timeEn: string }

type CourseDraft = {
  code: string
  fa: string
  en: string
  facultyFa: string
  facultyEn: string
  professorFa: string
  professorEn: string
  termFa: string
  termEn: string
}

const emptyCourseDraft: CourseDraft = {
  code: '', fa: '', en: '', facultyFa: '', facultyEn: '', professorFa: '', professorEn: '',
  termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026',
}

type Course = {
  id: string
  code: string
  fa: string
  en: string
  facultyFa: string
  facultyEn: string
  professorFa: string
  professorEn: string
  termFa: string
  termEn: string
  progress: number
  resources: number
  color: string
  icon: LucideIcon
  descriptionFa: string
  descriptionEn: string
}

type Material = {
  id: string
  titleFa: string
  titleEn: string
  courseId: string
  typeFa: string
  typeEn: string
  format: string
  size: string
  pages: number
  dateFa: string
  dateEn: string
}

type AddedFile = { id: string; name: string; sourceFileName: string; courseId: string; size: string; date: string; resourceType: UploadType }

const courses: Course[] = [
  {
    id: 'calculus', code: 'MTH 201', fa: 'ریاضی عمومی ۱', en: 'Calculus I', facultyFa: 'علوم پایه', facultyEn: 'Basic Sciences',
    professorFa: 'دکتر نادری', professorEn: 'Dr. Naderi', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 72, resources: 2,
    color: 'violet', icon: ChartNoAxesCombined,
    descriptionFa: 'مفاهیم پایه حد، پیوستگی، مشتق و کاربردهای آن‌ها به همراه تمرین‌ها و منابع تکمیلی.',
    descriptionEn: 'Core concepts of limits, continuity, derivatives and their applications, with exercises and supplementary resources.',
  },
  {
    id: 'programming', code: 'CSE 102', fa: 'مبانی برنامه‌نویسی', en: 'Programming Fundamentals', facultyFa: 'مهندسی کامپیوتر', facultyEn: 'Computer Engineering',
    professorFa: 'مهندس رضایی', professorEn: 'Eng. Rezaei', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 48, resources: 1,
    color: 'blue', icon: BookOpen,
    descriptionFa: 'آشنایی با الگوریتم، تفکر محاسباتی و اصول برنامه‌نویسی با مثال‌های کاربردی.',
    descriptionEn: 'An introduction to algorithms, computational thinking and programming principles through practical examples.',
  },
  {
    id: 'physics', code: 'PHY 110', fa: 'فیزیک پایه', en: 'General Physics', facultyFa: 'علوم پایه', facultyEn: 'Basic Sciences',
    professorFa: 'دکتر صالحی', professorEn: 'Dr. Salehi', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 61, resources: 1,
    color: 'orange', icon: Sparkles,
    descriptionFa: 'مروری بر مکانیک، حرکت، نیرو و انرژی با جزوه‌ها و نمونه‌مسئله‌های منتخب.',
    descriptionEn: 'A review of mechanics, motion, forces and energy with notes and selected problem sets.',
  },
  {
    id: 'discrete', code: 'CSE 214', fa: 'ریاضیات گسسته', en: 'Discrete Mathematics', facultyFa: 'مهندسی کامپیوتر', facultyEn: 'Computer Engineering',
    professorFa: 'دکتر احمدی', professorEn: 'Dr. Ahmadi', termFa: 'نیم‌سال اول ۱۴۰۵', termEn: 'Fall 2026', progress: 35, resources: 1,
    color: 'green', icon: BookMarked,
    descriptionFa: 'منطق، مجموعه‌ها، روابط، شمارش و مبانی نظری موردنیاز علوم کامپیوتر.',
    descriptionEn: 'Logic, sets, relations, counting and theoretical foundations for computer science.',
  },
]

const baseMaterials: Material[] = [
  { id: 'm1', titleFa: 'جزوه جلسه اول تا سوم', titleEn: 'Lecture notes · Chapters 1–3', courseId: 'calculus', typeFa: 'جزوه درس', typeEn: 'Lecture notes', format: 'PDF', size: '2.4 MB', pages: 28, dateFa: '۲ روز پیش', dateEn: '2 days ago' },
  { id: 'm2', titleFa: 'تمرین سری اول', titleEn: 'Problem set 01', courseId: 'programming', typeFa: 'تمرین', typeEn: 'Assignment', format: 'PDF', size: '840 KB', pages: 6, dateFa: '۳ روز پیش', dateEn: '3 days ago' },
  { id: 'm3', titleFa: 'اسلایدهای مبانی مکانیک', titleEn: 'Introduction to Mechanics', courseId: 'physics', typeFa: 'اسلاید آموزشی', typeEn: 'Lecture slides', format: 'PDF', size: '5.1 MB', pages: 42, dateFa: '۵ روز پیش', dateEn: '5 days ago' },
  { id: 'm4', titleFa: 'خلاصه منطق گزاره‌ها', titleEn: 'Propositional Logic Summary', courseId: 'discrete', typeFa: 'خلاصه درس', typeEn: 'Study summary', format: 'PDF', size: '1.2 MB', pages: 14, dateFa: '۱ هفته پیش', dateEn: '1 week ago' },
  { id: 'm5', titleFa: 'نمونه سؤال میان‌ترم', titleEn: 'Midterm sample questions', courseId: 'calculus', typeFa: 'نمونه سؤال', typeEn: 'Sample questions', format: 'PDF', size: '1.8 MB', pages: 9, dateFa: '۱ هفته پیش', dateEn: '1 week ago' },
]

const announcements: Announcement[] = [
  { id: 1, tagFa: 'اطلاعیه آموزشی', tagEn: 'Academic notice', titleFa: 'منابع میان‌ترم ریاضی عمومی به‌روزرسانی شد', titleEn: 'Calculus midterm resources updated', bodyFa: 'جزوه‌های فصل دوم و سوم به همراه نمونه سؤال جدید در صفحه درس قرار گرفت.', bodyEn: 'Chapter 2 and 3 notes, plus a new sample question set, are now available on the course page.', dateFa: 'امروز · ۱۰:۳۰', dateEn: 'Today · 10:30 AM', tone: 'blue' },
  { id: 2, tagFa: 'اطلاعیه سامانه', tagEn: 'Platform notice', titleFa: 'راهنمای استفاده از کتابخانه منابع', titleEn: 'Resource library guide', bodyFa: 'برای دسترسی سریع‌تر، می‌توانید منابع را بر اساس نام درس یا نوع فایل جست‌وجو کنید.', bodyEn: 'For quicker access, search resources by course name or file type.', dateFa: 'دیروز · ۱۴:۱۵', dateEn: 'Yesterday · 2:15 PM', tone: 'violet' },
  { id: 3, tagFa: 'یادآوری', tagEn: 'Reminder', titleFa: 'برنامه کلاس‌های نیم‌سال در دسترس است', titleEn: 'Semester class schedule is available', bodyFa: 'برنامه به‌روزشده کلاس‌ها را در بخش اطلاعات آموزشی مشاهده کنید.', bodyEn: 'View the updated class schedule in the academic information section.', dateFa: '۲ روز پیش', dateEn: '2 days ago', tone: 'green' },
]


const initialStudents: Student[] = [
  { id: 's-1001', name: 'نگار محمدی', studentId: '۱۴۰۵۱۲۳۴۵', email: 'negar.m@students.noma.edu', major: 'مهندسی کامپیوتر', status: 'pending', joined: 'امروز' },
  { id: 's-1002', name: 'امیر رضایی', studentId: '۱۴۰۴۰۸۷۶۵', email: 'amir.r@students.noma.edu', major: 'علوم کامپیوتر', status: 'active', joined: 'دیروز' },
  { id: 's-1003', name: 'سارا کریمی', studentId: '۱۴۰۳۱۱۲۲۱', email: 'sara.k@students.noma.edu', major: 'مهندسی برق', status: 'active', joined: '۲ روز پیش' },
  { id: 's-1004', name: 'علی اکبری', studentId: '۱۴۰۵۰۲۴۴۱', email: 'ali.a@students.noma.edu', major: 'مهندسی کامپیوتر', status: 'pending', joined: 'امروز' },
  { id: 's-1005', name: 'مریم حسینی', studentId: '۱۴۰۲۱۷۰۹۸', email: 'maryam.h@students.noma.edu', major: 'ریاضی کاربردی', status: 'suspended', joined: '۱ هفته پیش' },
]

const initialStaff = [
  { id: 'a-1', name: 'مدیر سامانه', email: 'admin@noma.edu', roleFa: 'مدیر کل', roleEn: 'Super admin', active: true, scopeFa: 'تمام بخش‌ها', scopeEn: 'All sections' },
  { id: 'a-2', name: 'کارشناس آموزش', email: 'academic@noma.edu', roleFa: 'مدیر آموزشی', roleEn: 'Academic manager', active: true, scopeFa: 'درس‌ها و جزوات', scopeEn: 'Courses & materials' },
  { id: 'a-3', name: 'مسئول محتوا', email: 'content@noma.edu', roleFa: 'مدیر محتوا', roleEn: 'Content editor', active: false, scopeFa: 'جزوات و اطلاعیه‌ها', scopeEn: 'Materials & notices' },
]

const uploadTypeLabels: Record<UploadType, { fa: string; en: string }> = {
  notes: { fa: 'جزوه درس', en: 'Lecture notes' },
  assignment: { fa: 'تمرین', en: 'Assignment' },
  slides: { fa: 'اسلاید آموزشی', en: 'Lecture slides' },
  sample: { fa: 'نمونه سؤال', en: 'Sample questions' },
}

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

function PwaInstallButton({ language }: { language: Language }) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const checkInstalledState = () => {
      const nav = navigator as Navigator & { standalone?: boolean }
      const standalone = window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
      setIsInstalled(standalone)
    }

    const handleInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }

    const handleInstalled = () => {
      setIsInstalled(true)
      setInstallPrompt(null)
    }

    checkInstalledState()
    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (isInstalled) return

    if (!installPrompt) {
      window.alert(language === 'fa'
        ? 'برای نصب NOMA در Chrome یا Edge منوی مرورگر (⋮) را باز کن و گزینه Install app یا نصب برنامه را بزن. در Safari آیفون، Share و سپس Add to Home Screen را انتخاب کن. نصب PWA به آدرس HTTPS یا localhost نیاز دارد.'
        : 'To install NOMA in Chrome or Edge, open the browser menu (⋮) and choose Install app. On iPhone Safari, tap Share, then Add to Home Screen. PWA installation requires HTTPS or localhost.')
      return
    }

    try {
      await installPrompt.prompt()
      const choice = await installPrompt.userChoice
      if (choice.outcome === 'accepted') setIsInstalled(true)
    } catch {
      window.alert(language === 'fa'
        ? 'فعلاً امکان بازکردن پنجره نصب وجود ندارد. از منوی مرورگر گزینه نصب برنامه را انتخاب کن.'
        : 'The install prompt could not be opened. Please use the browser menu and choose Install app.')
    } finally {
      setInstallPrompt(null)
    }
  }

  const label = language === 'fa'
    ? (isInstalled ? 'نصب‌شده' : 'نصب اپ')
    : (isInstalled ? 'Installed' : 'Install app')

  return (
    <button
      type="button"
      className="pwa-install-button"
      onClick={handleInstall}
      disabled={isInstalled}
      aria-label={label}
      title={label}
    >
      <Download size={15} />
      <span className="pwa-install-label">{label}</span>
    </button>
  )
}

export default function Home() {
  const [language, setLanguage] = useState<Language>('fa')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return window.localStorage.getItem('noma-theme') === 'dark' ? 'dark' : 'light' }
    catch { return 'light' }
  })
  const [view, setView] = useState<View>('dashboard')
  const [selectedCourseId, setSelectedCourseId] = useState('calculus')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [authMode, setAuthMode] = useState<AuthMode>(null)
  const [toast, setToast] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [adminPreviewEnabled, setAdminPreviewEnabled] = useState(false)
  const [addedFiles, setAddedFiles] = useState<AddedFile[]>([])
  const [uploadCourse, setUploadCourse] = useState(courses[0].id)
  const [uploadTitle, setUploadTitle] = useState('')
  const [uploadType, setUploadType] = useState<UploadType>('notes')
  const [uploadFileName, setUploadFileName] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [savedIds, setSavedIds] = useState<string[]>(['m1'])
  const [managedCourses, setManagedCourses] = useState<Course[]>(courses)
  const [managedMaterials, setManagedMaterials] = useState<Material[]>(baseMaterials)
  const [managedAnnouncements, setManagedAnnouncements] = useState<Announcement[]>(announcements)
  const [hiddenMaterialIds, setHiddenMaterialIds] = useState<string[]>([])
  const [adminTab, setAdminTab] = useState<AdminTab>('overview')
  const [courseDraft, setCourseDraft] = useState<CourseDraft>(emptyCourseDraft)
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null)
  const [adminCourseSearch, setAdminCourseSearch] = useState('')
  const [adminMaterialSearch, setAdminMaterialSearch] = useState('')
  const [adminStudentSearch, setAdminStudentSearch] = useState('')
  const [studentStatusFilter, setStudentStatusFilter] = useState<'all' | StudentStatus>('all')
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [staffMembers, setStaffMembers] = useState(initialStaff)
  const [newStaffName, setNewStaffName] = useState('')
  const [newStaffEmail, setNewStaffEmail] = useState('')
  const [newStaffRole, setNewStaffRole] = useState<'academic' | 'content'>('content')
  const [noticeTitleFa, setNoticeTitleFa] = useState('')
  const [noticeTitleEn, setNoticeTitleEn] = useState('')
  const [noticeBodyFa, setNoticeBodyFa] = useState('')
  const [noticeBodyEn, setNoticeBodyEn] = useState('')
  const [noticeTone, setNoticeTone] = useState<'blue' | 'violet' | 'green'>('blue')
  const [adminActivities, setAdminActivities] = useState<ActivityItem[]>([
    { id: 'act-1', fa: 'منابع اولیه به سامانه اضافه شدند.', en: 'Initial resources were added to the portal.', timeFa: 'امروز · ۰۹:۴۰', timeEn: 'Today · 09:40' },
    { id: 'act-2', fa: 'ساختار درس‌های ترم ایجاد شد.', en: 'Semester course structure was created.', timeFa: 'دیروز · ۱۵:۲۰', timeEn: 'Yesterday · 15:20' },
    { id: 'act-3', fa: 'اطلاعیه آغاز نیم‌سال منتشر شد.', en: 'Semester opening notice was published.', timeFa: '۲ روز پیش', timeEn: '2 days ago' },
  ])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isFa = language === 'fa'
  const direction = isFa ? 'rtl' : 'ltr'
  const t = (fa: string, en: string) => isFa ? fa : en

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0c1422' : '#4568d9')
    try { window.localStorage.setItem('noma-theme', theme) } catch { /* Storage may be disabled by the browser. */ }
  }, [theme])

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')
  const themeLabel = theme === 'dark' ? t('فعال‌کردن حالت روشن', 'Switch to light mode') : t('فعال‌کردن حالت تاریک', 'Switch to dark mode')

  const allMaterials = useMemo(() => [
    ...addedFiles.map((file): Material => ({
      id: file.id, titleFa: file.name, titleEn: file.name, courseId: file.courseId,
      typeFa: uploadTypeLabels[file.resourceType].fa, typeEn: uploadTypeLabels[file.resourceType].en, format: file.sourceFileName.split('.').pop()?.toUpperCase() || 'FILE',
      size: file.size, pages: 0, dateFa: 'همین حالا', dateEn: 'Just now',
    })),
    ...managedMaterials,
  ], [addedFiles, managedMaterials])

  const filteredMaterials = useMemo(() => allMaterials.filter((item) => !hiddenMaterialIds.includes(item.id)).filter((item) => {
    const course = managedCourses.find((entry) => entry.id === item.courseId)
    const searchText = `${item.titleFa} ${item.titleEn} ${course?.fa ?? ''} ${course?.en ?? ''}`.toLowerCase()
    const matchesSearch = searchText.includes(query.toLowerCase())
    const matchesFilter = filter === 'all' || (filter === 'pdf' ? item.format === 'PDF' : item.typeEn.toLowerCase().includes(filter))
    return matchesSearch && matchesFilter
  }), [allMaterials, filter, query, managedCourses, hiddenMaterialIds])

  const selectedCourse = managedCourses.find((course) => course.id === selectedCourseId) ?? managedCourses[0] ?? courses[0]
  const visibleMaterials = allMaterials.filter((item) => !hiddenMaterialIds.includes(item.id))
  const courseMaterials = visibleMaterials.filter((item) => item.courseId === selectedCourseId)

  const addAdminActivity = (fa: string, en: string) => {
    setAdminActivities((items) => [{
      id: `act-${Date.now()}`, fa, en,
      timeFa: 'همین حالا', timeEn: 'Just now',
    }, ...items].slice(0, 8))
  }

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3200)
  }

  const navigate = (nextView: View) => {
    setView(nextView)
    setQuery('')
    setMobileMenuOpen(false)
  }

  const openCourse = (id: string) => {
    setSelectedCourseId(id)
    setView('course')
    setQuery('')
  }

  const handleUpload = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!managedCourses.length) {
      showToast(t('ابتدا یک درس ایجاد کنید.', 'Create a course before uploading a resource.'))
      return
    }
    if (!selectedFile) {
      showToast(t('ابتدا فایل موردنظر را انتخاب کنید.', 'Please choose a file first.'))
      return
    }
    if (selectedFile.size > 20 * 1024 * 1024) {
      showToast(t('حجم فایل نباید بیشتر از ۲۰ مگابایت باشد.', 'The file must be 20 MB or smaller.'))
      return
    }
    if (!/\.(pdf|ppt|pptx|doc|docx)$/i.test(selectedFile.name)) {
      showToast(t('فرمت فایل پشتیبانی نمی‌شود.', 'This file type is not supported.'))
      return
    }
    if (!uploadTitle.trim()) {
      showToast(t('عنوان فایل را وارد کنید.', 'Please enter a file title.'))
      return
    }
    setAddedFiles((previous) => [{
      id: `up-${Date.now()}`, name: uploadTitle.trim(), sourceFileName: selectedFile.name, courseId: uploadCourse, resourceType: uploadType,
      size: formatBytes(selectedFile.size), date: new Date().toLocaleDateString(),
    }, ...previous])
    addAdminActivity(`فایل «${uploadTitle.trim()}» به منابع اضافه شد.`, `Resource “${uploadTitle.trim()}” was added.`)
    setSelectedFile(null)
    setUploadFileName('')
    setUploadTitle('')
    if (fileInputRef.current) fileInputRef.current.value = ''
    showToast(t('فایل به فهرست نمایشی اضافه شد؛ هنوز روی سرور ذخیره نشده است.', 'File added to the demo list; it has not been saved to a server.'))
  }


  const handleCourseSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!courseDraft.fa.trim() || !courseDraft.en.trim() || !courseDraft.code.trim()) {
      showToast(t('نام فارسی، نام انگلیسی و کد درس الزامی است.', 'Persian name, English name and course code are required.'))
      return
    }

    if (editingCourseId) {
      setManagedCourses((items) => items.map((course) => course.id === editingCourseId ? {
        ...course,
        ...courseDraft,
      } : course))
      addAdminActivity(`اطلاعات درس «${courseDraft.fa}» ویرایش شد.`, `Course “${courseDraft.en}” was updated.`)
      showToast(t('اطلاعات درس به‌روزرسانی شد.', 'Course updated successfully.'))
    } else {
      const newCourse: Course = {
        id: `course-${Date.now()}`,
        ...courseDraft,
        progress: 0,
        resources: 0,
        color: 'blue',
        icon: BookOpen,
        descriptionFa: 'توضیحات این درس بعداً توسط مدیر تکمیل می‌شود.',
        descriptionEn: 'The course description will be completed by an administrator.',
      }
      setManagedCourses((items) => [...items, newCourse])
      addAdminActivity(`درس جدید «${courseDraft.fa}» ایجاد شد.`, `New course “${courseDraft.en}” was created.`)
      showToast(t('درس جدید به فهرست اضافه شد.', 'New course added to the list.'))
    }
    setCourseDraft(emptyCourseDraft)
    setEditingCourseId(null)
  }

  const startCourseEdit = (course: Course) => {
    setEditingCourseId(course.id)
    setCourseDraft({
      code: course.code, fa: course.fa, en: course.en,
      facultyFa: course.facultyFa, facultyEn: course.facultyEn,
      professorFa: course.professorFa, professorEn: course.professorEn,
      termFa: course.termFa, termEn: course.termEn,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteCourse = (course: Course) => {
    const hasMaterial = allMaterials.some((item) => item.courseId === course.id)
    const message = hasMaterial
      ? t('این درس دارای منبع است. با حذف آن، منابع وابسته نیز از فهرست درس‌ها حذف می‌شوند. ادامه می‌دهید؟', 'This course has resources. Deleting it also removes its associated resources from the course list. Continue?')
      : t('این درس حذف شود؟', 'Delete this course?')
    if (!window.confirm(message)) return
    setManagedCourses((items) => items.filter((item) => item.id !== course.id))
    setManagedMaterials((items) => items.filter((item) => item.courseId !== course.id))
    setAddedFiles((items) => items.filter((item) => item.courseId !== course.id))
    setHiddenMaterialIds((items) => items.filter((id) => !allMaterials.some((material) => material.id === id && material.courseId === course.id)))
    addAdminActivity(`درس «${course.fa}» حذف شد.`, `Course “${course.en}” was deleted.`)
    if (selectedCourseId === course.id) setSelectedCourseId(managedCourses.find((item) => item.id !== course.id)?.id ?? '')
    if (uploadCourse === course.id) setUploadCourse(managedCourses.find((item) => item.id !== course.id)?.id ?? '')
    showToast(t('درس حذف شد.', 'Course deleted.'))
  }

  const toggleMaterialVisibility = (material: Material) => {
    const isHidden = hiddenMaterialIds.includes(material.id)
    setHiddenMaterialIds((items) => isHidden ? items.filter((id) => id !== material.id) : [...items, material.id])
    addAdminActivity(
      isHidden ? `منبع «${material.titleFa}» منتشر شد.` : `منبع «${material.titleFa}» از دید دانشجویان خارج شد.`,
      isHidden ? `Resource “${material.titleEn}” was published.` : `Resource “${material.titleEn}” was hidden from students.`,
    )
    showToast(isHidden ? t('منبع برای دانشجویان منتشر شد.', 'Resource published for students.') : t('منبع از دید دانشجویان مخفی شد.', 'Resource hidden from students.'))
  }

  const deleteMaterial = (material: Material) => {
    if (!window.confirm(t('این فایل از فهرست منابع حذف شود؟', 'Remove this file from the resources?'))) return
    setManagedMaterials((items) => items.filter((item) => item.id !== material.id))
    setAddedFiles((items) => items.filter((item) => item.id !== material.id))
    setHiddenMaterialIds((items) => items.filter((id) => id !== material.id))
    addAdminActivity(`منبع «${material.titleFa}» حذف شد.`, `Resource “${material.titleEn}” was deleted.`)
    showToast(t('منبع حذف شد.', 'Resource deleted.'))
  }

  const updateStudentStatus = (student: Student, status: StudentStatus) => {
    setStudents((items) => items.map((item) => item.id === student.id ? { ...item, status } : item))
    const labelFa = status === 'active' ? 'تأیید' : status === 'suspended' ? 'تعلیق' : 'در انتظار بررسی'
    const labelEn = status === 'active' ? 'approved' : status === 'suspended' ? 'suspended' : 'set to pending'
    addAdminActivity(`وضعیت دانشجوی «${student.name}» به «${labelFa}» تغییر کرد.`, `Student “${student.name}” was ${labelEn}.`)
    showToast(status === 'active' ? t('حساب دانشجو تأیید شد.', 'Student account approved.') : status === 'suspended' ? t('حساب دانشجو تعلیق شد.', 'Student account suspended.') : t('وضعیت دانشجو تغییر کرد.', 'Student status updated.'))
  }

  const inviteStaffMember = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newStaffName.trim() || !newStaffEmail.trim()) {
      showToast(t('نام و ایمیل مدیر جدید را وارد کنید.', 'Enter the new administrator name and email.'))
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newStaffEmail)) {
      showToast(t('ایمیل واردشده معتبر نیست.', 'The email address is not valid.'))
      return
    }
    const academic = newStaffRole === 'academic'
    const member = {
      id: `a-${Date.now()}`, name: newStaffName.trim(), email: newStaffEmail.trim(),
      roleFa: academic ? 'مدیر آموزشی' : 'مدیر محتوا',
      roleEn: academic ? 'Academic manager' : 'Content editor',
      active: false,
      scopeFa: academic ? 'درس‌ها و ساختار آموزشی' : 'جزوات و اطلاعیه‌ها',
      scopeEn: academic ? 'Courses & academic structure' : 'Materials & announcements',
    }
    setStaffMembers((items) => [...items, member])
    addAdminActivity(`دعوت مدیر جدید برای «${member.name}» ثبت شد.`, `Administrator invitation created for “${member.name}”.`)
    setNewStaffName('')
    setNewStaffEmail('')
    showToast(t('حساب مدیریتی به فهرست پیش‌نمایش اضافه شد.', 'Admin account added to the preview list.'))
  }

  const publishAnnouncement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!noticeTitleFa.trim() || !noticeTitleEn.trim() || !noticeBodyFa.trim() || !noticeBodyEn.trim()) {
      showToast(t('عنوان و متن اطلاعیه را به هر دو زبان وارد کنید.', 'Enter the announcement title and body in both languages.'))
      return
    }
    const notice: Announcement = {
      id: Date.now(), tagFa: 'اطلاعیه آموزشی', tagEn: 'Academic notice',
      titleFa: noticeTitleFa.trim(), titleEn: noticeTitleEn.trim(),
      bodyFa: noticeBodyFa.trim(), bodyEn: noticeBodyEn.trim(),
      dateFa: 'همین حالا', dateEn: 'Just now', tone: noticeTone,
    }
    setManagedAnnouncements((items) => [notice, ...items])
    addAdminActivity(`اطلاعیه «${notice.titleFa}» منتشر شد.`, `Announcement “${notice.titleEn}” was published.`)
    setNoticeTitleFa(''); setNoticeTitleEn(''); setNoticeBodyFa(''); setNoticeBodyEn('')
    showToast(t('اطلاعیه منتشر شد.', 'Announcement published.'))
  }

  const deleteAnnouncement = (notice: Announcement) => {
    if (!window.confirm(t('این اطلاعیه حذف شود؟', 'Delete this announcement?'))) return
    setManagedAnnouncements((items) => items.filter((item) => item.id !== notice.id))
    addAdminActivity(`اطلاعیه «${notice.titleFa}» حذف شد.`, `Announcement “${notice.titleEn}” was deleted.`)
    showToast(t('اطلاعیه حذف شد.', 'Announcement deleted.'))
  }

  const toggleSaved = (id: string) => {
    setSavedIds((previous) => previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id])
  }

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    showToast(t('این فرم فقط پیش‌نمایش است؛ برای ورود یا ثبت‌نام واقعی باید سرویس احراز هویت دانشگاه متصل شود.', 'This is a preview form. Real sign-in and registration require the university authentication service.'))
  }

  const courseName = (course: Course) => t(course.fa, course.en)
  const pageTitle: Record<View, string> = {
    dashboard: t('داشبورد دانشجو', 'Student dashboard'),
    courses: t('درس‌های من', 'My courses'),
    library: t('کتابخانه منابع', 'Resource library'),
    announcements: t('اطلاعیه‌ها', 'Announcements'),
    profile: t('حساب کاربری', 'My profile'),
    admin: t('پنل مدیریت', 'Admin workspace'),
    course: courseName(selectedCourse),
  }

  const sidebarItems: { id: View; label: string; en: string; icon: LucideIcon }[] = [
    { id: 'dashboard', label: 'داشبورد', en: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'درس‌های من', en: 'My courses', icon: BookOpen },
    { id: 'library', label: 'کتابخانه منابع', en: 'Resource library', icon: Library },
    { id: 'announcements', label: 'اطلاعیه‌ها', en: 'Announcements', icon: Megaphone },
  ]

  const renderMaterialRow = (material: Material) => {
    const course = managedCourses.find((item) => item.id === material.courseId) ?? managedCourses[0]
    const saved = savedIds.includes(material.id)
    return (
      <div className="material-row" key={material.id}>
        <div className={`file-icon ${material.format.toLowerCase() === 'pdf' ? 'pdf' : 'generic'}`}><FileText size={19} /></div>
        <div className="material-info">
          <strong>{t(material.titleFa, material.titleEn)}</strong>
          <span>{courseName(course)} <i /> {t(material.typeFa, material.typeEn)}</span>
        </div>
        <div className="material-meta"><span>{material.format}</span><small>{material.size}</small></div>
        <div className="material-date">{t(material.dateFa, material.dateEn)}</div>
        <div className="material-actions">
          <button className={`icon-button ${saved ? 'is-saved' : ''}`} aria-label={t('ذخیره', 'Save')} onClick={() => toggleSaved(material.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /></button>
          <button className="icon-button" aria-label={t('دانلود', 'Download')} onClick={() => showToast(t('فایل نمونه است؛ لینک دانلود پس از اتصال فایل‌های واقعی فعال می‌شود.', 'Demo file only; downloads will work when real files are connected.'))}><Download size={17} /></button>
        </div>
      </div>
    )
  }

  const renderCourseCard = (course: Course, compact = false) => {
    const Icon = course.icon
    return (
      <button className={`course-card ${compact ? 'compact' : ''}`} key={course.id} onClick={() => openCourse(course.id)}>
        <div className="course-card-top">
          <div className={`course-icon ${course.color}`}><Icon size={21} strokeWidth={1.8} /></div>
          <span className="course-code">{course.code}</span>
          <ArrowUpRight className="course-open" size={17} />
        </div>
        <div className="course-card-title">{courseName(course)}</div>
        <div className="course-card-subtitle">{t(course.professorFa, course.professorEn)}</div>
        <div className="course-card-bottom">
          <span><FileText size={14} /> {allMaterials.filter((material) => material.courseId === course.id && !hiddenMaterialIds.includes(material.id)).length} {t('منبع', 'resources')}</span>
          <span>{course.progress}%</span>
        </div>
        <div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div>
      </button>
    )
  }

  const renderDashboard = () => (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> {t('پورتال آموزشی دانشجویان', 'STUDENT LEARNING PORTAL')}</div>
          <h1>{t('سلام، به فضای یادگیری‌ات خوش آمدی', 'Welcome to your learning space')}</h1>
          <p>{t('همه منابع درسی‌ات، یک‌جا و همیشه در دسترس.', 'All your study resources, organized in one place.')}</p>
        </div>
        <button className="semester-pill" onClick={() => showToast(t('ترم فعال: نیم‌سال اول ۱۴۰۵', 'Active term: Fall 2026'))}>
          <CalendarDays size={16} /><span>{t('نیم‌سال اول ۱۴۰۵', 'Fall semester 2026')}</span><ChevronDown size={15} />
        </button>
      </section>

      <section className="hero-panel">
        <div className="hero-copy">
          <div className="hero-label"><Sparkles size={15} /> {t('شروع یک ترم پربار', 'A fresh semester')}</div>
          <h2>{t('یادگیری منظم،\nنتیجه‌های بهتر.', 'Stay organized.\nLearn with focus.')}</h2>
          <p>{t('درس‌ها و منابع منتخب این نیم‌سال را دنبال کن و همیشه یک قدم جلوتر باش.', 'Keep track of your courses and curated resources throughout the semester.')}</p>
          <button className="hero-button" onClick={() => navigate('courses')}>{t('مشاهده درس‌های من', 'Explore my courses')} {isFa ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}</button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-book"><BookOpen size={72} strokeWidth={1.15} /></div>
          <div className="floating-note note-top"><span className="note-mark"><Check size={12} /></span>{t('منابع به‌روز', 'Updated resources')}</div>
          <div className="floating-note note-bottom"><span className="note-graphic"><FileText size={15} /></span><span><b>{visibleMaterials.length}</b><small>{t('فایل آموزشی', 'Learning files')}</small></span></div>
          <div className="hero-star star-a">✳</div><div className="hero-star star-b">✦</div>
        </div>
        <div className="hero-index">01 <span /> 03</div>
      </section>

      <section className="stat-grid">
        <div className="stat-card"><div className="stat-icon blue"><BookOpen size={19} /></div><div><span>{t('درس‌های فعال', 'Active courses')}</span><strong>{managedCourses.length} <small>{t('درس', 'courses')}</small></strong></div><div className="stat-foot positive"><span>+۲</span> {t('نسبت به ترم قبل', 'vs last term')}</div></div>
        <div className="stat-card"><div className="stat-icon violet"><FolderOpen size={19} /></div><div><span>{t('منابع در دسترس', 'Available resources')}</span><strong>{visibleMaterials.length} <small>{t('فایل', 'files')}</small></strong></div><div className="stat-foot">{t(`در ${managedCourses.length} درس دسته‌بندی شده`, `Across ${managedCourses.length} courses`)}</div></div>
        <div className="stat-card"><div className="stat-icon orange"><Bell size={19} /></div><div><span>{t('به‌روزرسانی جدید', 'New updates')}</span><strong>{managedAnnouncements.length} <small>{t('مورد', 'updates')}</small></strong></div><div className="stat-foot new-update"><span className="tiny-dot" /> {t('در هفته جاری', 'This week')}</div></div>
      </section>

      <div className="section-heading"><div><div className="section-kicker">{t('مسیر آموزشی', 'YOUR LEARNING PATH')}</div><h2>{t('درس‌های این ترم', 'Your courses')}</h2><p>{t('برای دیدن جزئیات و منابع هر درس، آن را انتخاب کن.', 'Select a course to explore its notes and resources.')}</p></div><button className="text-link" onClick={() => navigate('courses')}>{t('همه درس‌ها', 'All courses')} {isFa ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}</button></div>
      <div className="course-grid">{managedCourses.slice(0, 3).map((course) => renderCourseCard(course))}</div>

      <div className="content-grid lower-grid">
        <section className="surface-card recent-card">
          <div className="card-heading"><div><div className="section-kicker">{t('آخرین بارگذاری‌ها', 'RECENTLY ADDED')}</div><h3>{t('منابع تازه', 'Latest resources')}</h3></div><button className="text-link" onClick={() => navigate('library')}>{t('مشاهده همه', 'View all')} {isFa ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}</button></div>
          <div className="material-list">{visibleMaterials.slice(0, 4).map(renderMaterialRow)}</div>
        </section>
        <aside className="surface-card notice-card">
          <div className="card-heading"><div><div className="section-kicker">{t('در جریان باش', 'STAY INFORMED')}</div><h3>{t('اطلاعیه‌های مهم', 'Announcements')}</h3></div><button className="more-button" onClick={() => navigate('announcements')}><MoreHorizontal size={19} /></button></div>
          {managedAnnouncements.slice(0, 2).map((item) => <button className="notice-item" key={item.id} onClick={() => navigate('announcements')}><span className={`notice-dot ${item.tone}`} /><span className="notice-text"><small>{t(item.tagFa, item.tagEn)}</small><b>{t(item.titleFa, item.titleEn)}</b><em>{t(item.dateFa, item.dateEn)}</em></span><ChevronLeft size={15} className="notice-chevron" /></button>)}
          <button className="notice-footer" onClick={() => navigate('announcements')}>{t('همه اطلاعیه‌ها', 'All announcements')} {isFa ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}</button>
        </aside>
      </div>
    </>
  )

  const renderCourses = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('برنامه آموزشی', 'ACADEMIC OVERVIEW')}</div><h1>{t('درس‌های من', 'My courses')}</h1><p>{t('درس‌ها و منابع آموزشی این نیم‌سال را در یک نگاه دنبال کن.', 'Explore your courses and learning resources for this semester.')}</p></div><span className="count-chip">{managedCourses.length} {t('درس فعال', 'active courses')}</span></div>
      <div className="filter-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('جست‌وجو در نام درس یا کد درس...', 'Search course name or code...')} /></div><button className="filter-button" onClick={() => setFilter(filter === 'all' ? 'pdf' : 'all')}><Filter size={16} /> {filter === 'all' ? t('همه درس‌ها', 'All courses') : t('نمایش همه', 'Show all')}</button></div>
      <div className="course-grid all-courses">{managedCourses.filter((course) => `${course.fa} ${course.en} ${course.code}`.toLowerCase().includes(query.toLowerCase())).map((course) => renderCourseCard(course))}</div>
      <div className="info-banner"><GraduationCap size={20} /><div><b>{t('به‌روزرسانی منابع با ادمین است', 'Resources are managed by the academic team')}</b><span>{t('جزوه‌ها و فایل‌های هر درس توسط مدیر سامانه منتشر می‌شوند و برای همه دانشجویان همان درس قابل مشاهده‌اند.', 'Course notes and files are published by administrators and made available to enrolled students.')}</span></div></div>
    </>
  )

  const renderLibrary = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('مرکز فایل‌های آموزشی', 'LEARNING MATERIALS')}</div><h1>{t('کتابخانه منابع', 'Resource library')}</h1><p>{t('جزوه‌ها، تمرین‌ها و مطالب آموزشی درس‌ها را پیدا کن.', 'Find lecture notes, assignments and study materials across your courses.')}</p></div><span className="count-chip">{visibleMaterials.length} {t('منبع', 'resources')}</span></div>
      <div className="library-tools"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('نام جزوه، درس یا کلیدواژه را جست‌وجو کن...', 'Search by file, course or keyword...')} /></div><div className="filter-chips"><button className={filter === 'all' ? 'selected' : ''} onClick={() => setFilter('all')}>{t('همه', 'All')}</button><button className={filter === 'pdf' ? 'selected' : ''} onClick={() => setFilter('pdf')}>PDF</button><button className={filter === 'assignment' ? 'selected' : ''} onClick={() => setFilter('assignment')}>{t('تمرین‌ها', 'Assignments')}</button></div></div>
      <div className="surface-card library-table"><div className="table-header"><span>{t('نام منبع', 'RESOURCE NAME')}</span><span>{t('فرمت / حجم', 'FORMAT / SIZE')}</span><span>{t('تاریخ انتشار', 'PUBLISHED')}</span><span>{t('دریافت', 'ACTIONS')}</span></div>{filteredMaterials.length ? filteredMaterials.map(renderMaterialRow) : <div className="empty-state"><Search size={25} /><b>{t('موردی پیدا نشد', 'No results found')}</b><span>{t('عبارت دیگری را جست‌وجو کن.', 'Try another search term.')}</span></div>}</div>
      <div className="library-note"><ShieldCheck size={18} /><span>{t('تمام فایل‌های این کتابخانه توسط تیم آموزشی دانشگاه بررسی و منتشر می‌شوند.', 'All materials in this library are reviewed and published by the university academic team.')}</span></div>
    </>
  )

  const renderAnnouncements = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('خبرهای دانشگاه', 'CAMPUS UPDATES')}</div><h1>{t('اطلاعیه‌ها', 'Announcements')}</h1><p>{t('آخرین خبرها و به‌روزرسانی‌های آموزشی را اینجا دنبال کن.', 'Keep up with the latest academic news and platform updates.')}</p></div><span className="count-chip">{managedAnnouncements.length} {t('اطلاعیه', 'notices')}</span></div>
      <div className="announcement-list">{managedAnnouncements.map((item) => <article className="surface-card announcement-card" key={item.id}><div className={`announcement-symbol ${item.tone}`}><Megaphone size={20} /></div><div className="announcement-content"><div className="announcement-meta"><span>{t(item.tagFa, item.tagEn)}</span><time>{t(item.dateFa, item.dateEn)}</time></div><h3>{t(item.titleFa, item.titleEn)}</h3><p>{t(item.bodyFa, item.bodyEn)}</p></div><ArrowUpRight size={17} className="announcement-arrow" /></article>)}</div>
    </>
  )

  const renderCourseDetail = () => {
    const Icon = selectedCourse.icon
    return (
      <>
        <button className="back-link" onClick={() => navigate('courses')}>{isFa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}{t('بازگشت به درس‌ها', 'Back to courses')}</button>
        <section className="course-detail-hero"><div className={`course-icon large ${selectedCourse.color}`}><Icon size={27} /></div><div className="course-detail-heading"><span>{selectedCourse.code} · {t(selectedCourse.facultyFa, selectedCourse.facultyEn)}</span><h1>{courseName(selectedCourse)}</h1><p>{t(selectedCourse.professorFa, selectedCourse.professorEn)} <i /> {t(selectedCourse.termFa, selectedCourse.termEn)}</p></div><div className="detail-resources"><strong>{courseMaterials.length}</strong><span>{t('منبع منتشرشده', 'published resources')}</span></div></section>
        <div className="detail-description"><BookOpen size={18} /><p>{t(selectedCourse.descriptionFa, selectedCourse.descriptionEn)}</p></div>
        <div className="section-heading detail-heading"><div><div className="section-kicker">{t('محتوای آموزشی درس', 'COURSE MATERIALS')}</div><h2>{t('جزوه‌ها و فایل‌ها', 'Notes & files')}</h2><p>{t('همه منابع این درس در این بخش قرار دارند.', 'All available resources for this course are listed here.')}</p></div><span className="count-chip">{courseMaterials.length} {t('فایل', 'files')}</span></div>
        <div className="surface-card library-table">{courseMaterials.length ? courseMaterials.map(renderMaterialRow) : <div className="empty-state"><FolderOpen size={25} /><b>{t('هنوز منبعی منتشر نشده است', 'No resources published yet')}</b></div>}</div>
      </>
    )
  }

  const adminTabs: { id: AdminTab; fa: string; en: string; icon: LucideIcon }[] = [
    { id: 'overview', fa: 'نمای کلی', en: 'Overview', icon: LayoutDashboard },
    { id: 'courses', fa: 'مدیریت درس‌ها', en: 'Courses', icon: BookOpen },
    { id: 'materials', fa: 'جزوات و فایل‌ها', en: 'Materials', icon: FileStack },
    { id: 'students', fa: 'دانشجویان', en: 'Students', icon: Users },
    { id: 'announcements', fa: 'اطلاعیه‌ها', en: 'Announcements', icon: Megaphone },
    { id: 'access', fa: 'مدیران و دسترسی', en: 'Access control', icon: ShieldCheck },
  ]

  const adminStatusLabel = (status: StudentStatus) => status === 'active'
    ? t('تأییدشده', 'Approved')
    : status === 'pending' ? t('در انتظار', 'Pending') : t('تعلیق‌شده', 'Suspended')

  const renderAdmin = () => (
    <>
      <div className="page-intro admin-page-intro">
        <div><div className="section-kicker">{t('مدیریت محتوای آموزشی', 'CONTENT MANAGEMENT')}</div><h1>{t('پنل مدیریت', 'Admin workspace')}</h1><p>{t('مدیریت متمرکز درس‌ها، منابع و اعضای سامانه دانشگاهی.', 'A central workspace for courses, resources and university members.')}</p></div>
        <div className="admin-page-actions"><span className="admin-badge"><ShieldCheck size={15} /> {t('محیط نمایشی مدیر', 'Admin demo workspace')}</span><button className="secondary-button" onClick={() => { setAdminPreviewEnabled(false); navigate('dashboard') }}>{t('بازگشت به صفحه اصلی', 'Back to student home')}</button></div>
      </div>
      <div className="admin-warning"><ShieldCheck size={18} /><span>{t('این پنل در حال حاضر پیش‌نمایش فرانت‌اند است. تغییرات در همین نشست مرورگر نمایش داده می‌شوند؛ احراز هویت، سطح دسترسی و ذخیره دائمی باید در بک‌اند اعمال شوند.', 'This admin panel is currently a frontend prototype. Changes are shown in this browser session; authentication, permissions and persistent storage must be implemented in the backend.')}</span></div>

      <nav className="admin-tabs" aria-label={t('بخش‌های مدیریت', 'Admin sections')}>
        {adminTabs.map((tab) => { const Icon = tab.icon; return <button type="button" key={tab.id} className={`admin-tab ${adminTab === tab.id ? 'active' : ''}`} onClick={() => setAdminTab(tab.id)}><Icon size={16} /><span>{t(tab.fa, tab.en)}</span>{tab.id === 'students' && students.filter((student) => student.status === 'pending').length > 0 && <i>{students.filter((student) => student.status === 'pending').length}</i>}</button> })}
      </nav>

      {adminTab === 'overview' && <>
        <div className="stat-grid admin-stats">
          <div className="stat-card"><div className="stat-icon blue"><BookOpen size={19} /></div><div><span>{t('درس‌های فعال', 'Active courses')}</span><strong>{managedCourses.length} <small>{t('درس', 'courses')}</small></strong></div><div className="stat-foot">{t('در ساختار آموزشی', 'In academic structure')}</div></div>
          <div className="stat-card"><div className="stat-icon violet"><FileText size={19} /></div><div><span>{t('منابع ثبت‌شده', 'Registered resources')}</span><strong>{allMaterials.length} <small>{t('فایل', 'files')}</small></strong></div><div className="stat-foot">{hiddenMaterialIds.length} {t('مخفی از دانشجو', 'hidden from students')}</div></div>
          <div className="stat-card"><div className="stat-icon green"><Users size={19} /></div><div><span>{t('حساب‌های دانشجویی', 'Student accounts')}</span><strong>{students.length} <small>{t('نفر', 'members')}</small></strong></div><div className="stat-foot">{students.filter((student) => student.status === 'active').length} {t('حساب تأییدشده', 'approved accounts')}</div></div>
        </div>
        <div className="admin-overview-grid">
          <section className="surface-card admin-panel-card">
            <div className="card-heading"><div><div className="section-kicker">{t('نمای کلی سامانه', 'PORTAL OVERVIEW')}</div><h3>{t('وضعیت محتوای آموزشی', 'Academic content overview')}</h3></div><span className="admin-live-mark"><i />{t('پیش‌نمایش', 'Preview')}</span></div>
            <div className="admin-overview-metrics">
              <div><span>{t('منابع منتشرشده', 'Published resources')}</span><b>{visibleMaterials.length}</b><small>{t('قابل مشاهده برای دانشجو', 'Visible to students')}</small></div>
              <div><span>{t('اطلاعیه‌های فعال', 'Active announcements')}</span><b>{managedAnnouncements.length}</b><small>{t('در صفحه اطلاعیه‌ها', 'On announcements page')}</small></div>
              <div><span>{t('درخواست‌های عضویت', 'Membership requests')}</span><b>{students.filter((student) => student.status === 'pending').length}</b><small>{t('نیازمند بررسی مدیر', 'Require admin review')}</small></div>
            </div>
            <div className="admin-section-title"><b>{t('فعالیت‌های اخیر', 'Recent activity')}</b><button className="text-link" onClick={() => setAdminTab('materials')}>{t('مدیریت منابع', 'Manage resources')} <ArrowUpRight size={14} /></button></div>
            <div className="admin-activity-list">{adminActivities.slice(0, 4).map((activity) => <div className="admin-activity-item" key={activity.id}><span className="admin-activity-icon"><Activity size={15} /></span><span><b>{t(activity.fa, activity.en)}</b><small>{t(activity.timeFa, activity.timeEn)}</small></span></div>)}</div>
          </section>
          <section className="surface-card admin-panel-card admin-quick-card">
            <div className="card-heading"><div><div className="section-kicker">{t('دسترسی سریع', 'QUICK ACTIONS')}</div><h3>{t('کارهای مدیریتی', 'Admin shortcuts')}</h3></div><div className="stat-icon violet"><Sparkles size={18} /></div></div>
            <button className="admin-quick-action" onClick={() => { setAdminTab('materials'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><span className="quick-action-icon blue"><CloudUpload size={17} /></span><span><b>{t('بارگذاری جزوه جدید', 'Upload a new resource')}</b><small>{t('افزودن فایل به یک درس', 'Add a file to a course')}</small></span><ChevronLeft size={16} /></button>
            <button className="admin-quick-action" onClick={() => { setAdminTab('courses'); setEditingCourseId(null); setCourseDraft(emptyCourseDraft) }}><span className="quick-action-icon violet"><BookPlus size={17} /></span><span><b>{t('ایجاد درس جدید', 'Create a new course')}</b><small>{t('تکمیل ساختار آموزشی', 'Expand academic structure')}</small></span><ChevronLeft size={16} /></button>
            <button className="admin-quick-action" onClick={() => setAdminTab('students')}><span className="quick-action-icon green"><UserCheck size={17} /></span><span><b>{t('بررسی دانشجویان', 'Review student accounts')}</b><small>{t('تأیید درخواست‌های عضویت', 'Approve membership requests')}</small></span><ChevronLeft size={16} /></button>
            <button className="admin-quick-action" onClick={() => setAdminTab('announcements')}><span className="quick-action-icon orange"><Megaphone size={17} /></span><span><b>{t('انتشار اطلاعیه', 'Publish an announcement')}</b><small>{t('اطلاع‌رسانی به دانشجویان', 'Notify students')}</small></span><ChevronLeft size={16} /></button>
          </section>
        </div>
        <section className="surface-card admin-panel-card admin-pending-card">
          <div className="card-heading"><div><div className="section-kicker">{t('نیازمند اقدام', 'NEEDS ATTENTION')}</div><h3>{t('درخواست‌های عضویت جدید', 'New membership requests')}</h3></div><button className="secondary-button" onClick={() => { setAdminTab('students'); setStudentStatusFilter('pending') }}>{t('مشاهده همه', 'View all')} <ArrowUpRight size={14} /></button></div>
          {students.filter((student) => student.status === 'pending').length ? students.filter((student) => student.status === 'pending').slice(0, 3).map((student) => <div className="admin-pending-row" key={student.id}><div className="admin-student-avatar">{student.name.slice(0, 1)}</div><span><b>{student.name}</b><small>{student.studentId} · {student.email}</small></span><button className="admin-approve-button" onClick={() => updateStudentStatus(student, 'active')}><Check size={14} />{t('تأیید', 'Approve')}</button></div>) : <div className="empty-state compact-empty"><CheckCircle2 size={22} />{t('درخواست بررسی‌نشده‌ای وجود ندارد.', 'No pending requests.')}</div>}
        </section>
      </>}

      {adminTab === 'courses' && <>
        <div className="admin-section-heading"><div><div className="section-kicker">{t('ساختار آموزشی', 'ACADEMIC STRUCTURE')}</div><h2>{t('مدیریت درس‌ها', 'Course management')}</h2><p>{t('درس‌ها را ایجاد، ویرایش یا از فهرست آموزشی حذف کن.', 'Create, edit or remove courses from the academic catalog.')}</p></div><span className="count-chip">{managedCourses.length} {t('درس', 'courses')}</span></div>
        <div className="admin-course-management-grid">
          <section className="surface-card admin-panel-card">
            <div className="card-heading"><div><div className="section-kicker">{editingCourseId ? t('ویرایش درس', 'EDIT COURSE') : t('افزودن به کاتالوگ', 'ADD TO CATALOG')}</div><h3>{editingCourseId ? t('ویرایش اطلاعات درس', 'Edit course details') : t('ایجاد درس جدید', 'Create a course')}</h3></div><div className="stat-icon blue"><BookPlus size={18} /></div></div>
            <form className="admin-form" onSubmit={handleCourseSave}>
              <div className="admin-field-grid"><label className="field-label">{t('نام درس (فارسی)', 'Course name (Persian)')}<input value={courseDraft.fa} onChange={(e) => setCourseDraft({ ...courseDraft, fa: e.target.value })} placeholder={t('مثلاً: برنامه‌نویسی پیشرفته', 'e.g. Advanced programming')} /></label><label className="field-label">{t('نام درس (انگلیسی)', 'Course name (English)')}<input dir="ltr" value={courseDraft.en} onChange={(e) => setCourseDraft({ ...courseDraft, en: e.target.value })} placeholder="Advanced programming" /></label></div>
              <div className="admin-field-grid"><label className="field-label">{t('کد درس', 'Course code')}<input dir="ltr" value={courseDraft.code} onChange={(e) => setCourseDraft({ ...courseDraft, code: e.target.value.toUpperCase() })} placeholder="CSE 301" /></label><label className="field-label">{t('نام استاد', 'Instructor')}<input value={courseDraft.professorFa} onChange={(e) => setCourseDraft({ ...courseDraft, professorFa: e.target.value })} placeholder={t('نام استاد', 'Instructor name')} /></label></div>
              <div className="admin-field-grid"><label className="field-label">{t('دانشکده (فارسی)', 'Faculty (Persian)')}<input value={courseDraft.facultyFa} onChange={(e) => setCourseDraft({ ...courseDraft, facultyFa: e.target.value })} placeholder={t('مثلاً: فنی و مهندسی', 'Engineering')} /></label><label className="field-label">{t('دانشکده (انگلیسی)', 'Faculty (English)')}<input dir="ltr" value={courseDraft.facultyEn} onChange={(e) => setCourseDraft({ ...courseDraft, facultyEn: e.target.value })} placeholder="Engineering" /></label></div>
              <div className="admin-field-grid"><label className="field-label">{t('نیم‌سال (فارسی)', 'Term (Persian)')}<input value={courseDraft.termFa} onChange={(e) => setCourseDraft({ ...courseDraft, termFa: e.target.value })} /></label><label className="field-label">{t('نیم‌سال (انگلیسی)', 'Term (English)')}<input dir="ltr" value={courseDraft.termEn} onChange={(e) => setCourseDraft({ ...courseDraft, termEn: e.target.value })} /></label></div>
              <div className="admin-form-actions"><button className="primary-button" type="submit"><Check size={16} />{editingCourseId ? t('ذخیره تغییرات', 'Save changes') : t('ایجاد درس', 'Create course')}</button>{editingCourseId && <button className="secondary-button" type="button" onClick={() => { setEditingCourseId(null); setCourseDraft(emptyCourseDraft) }}>{t('لغو ویرایش', 'Cancel')}</button>}</div>
            </form>
          </section>
          <section className="surface-card admin-panel-card">
            <div className="card-heading"><div><div className="section-kicker">{t('فهرست آموزشی', 'COURSE CATALOG')}</div><h3>{t('درس‌های موجود', 'Existing courses')}</h3></div><span className="count-chip">{managedCourses.length}</span></div>
            <div className="search-box admin-table-search"><Search size={16} /><input value={adminCourseSearch} onChange={(e) => setAdminCourseSearch(e.target.value)} placeholder={t('جست‌وجوی درس یا کد...', 'Search course or code...')} /></div>
            <div className="admin-course-list">{managedCourses.filter((course) => `${course.fa} ${course.en} ${course.code}`.toLowerCase().includes(adminCourseSearch.toLowerCase())).map((course) => <div className="admin-course-row" key={course.id}><div className={`course-icon mini ${course.color}`}><course.icon size={16} /></div><span><b>{courseName(course)}</b><small>{course.code} · {t(course.facultyFa, course.facultyEn)}</small></span><em>{allMaterials.filter((item) => item.courseId === course.id).length} {t('منبع', 'files')}</em><button className="icon-button" title={t('ویرایش درس', 'Edit course')} onClick={() => startCourseEdit(course)}><Edit3 size={15} /></button><button className="icon-button danger-icon" title={t('حذف درس', 'Delete course')} onClick={() => deleteCourse(course)}><Trash2 size={15} /></button></div>)}</div>
            {managedCourses.filter((course) => `${course.fa} ${course.en} ${course.code}`.toLowerCase().includes(adminCourseSearch.toLowerCase())).length === 0 && <div className="empty-state"><BookOpen size={24} />{t('درسی با این عبارت پیدا نشد.', 'No matching courses found.')}</div>}
          </section>
        </div>
      </>}

      {adminTab === 'materials' && <>
        <div className="admin-section-heading"><div><div className="section-kicker">{t('کتابخانه دانشگاه', 'UNIVERSITY LIBRARY')}</div><h2>{t('مدیریت جزوات و فایل‌ها', 'Materials management')}</h2><p>{t('فایل‌ها را به درس مربوط متصل و وضعیت انتشار آن‌ها را کنترل کن.', 'Attach files to courses and control their publication status.')}</p></div><span className="count-chip">{allMaterials.length} {t('فایل', 'files')}</span></div>
        <div className="admin-material-grid">
          <section className="surface-card upload-card"><div className="card-heading"><div><div className="section-kicker">{t('افزودن محتوای جدید', 'ADD NEW CONTENT')}</div><h3>{t('بارگذاری منبع آموزشی', 'Upload a resource')}</h3></div><div className="stat-icon violet"><CloudUpload size={19} /></div></div>
            <form onSubmit={handleUpload} className="upload-form">
              <label className="field-label">{t('عنوان فایل', 'Resource title')}<input value={uploadTitle} onChange={(event) => setUploadTitle(event.target.value)} placeholder={t('مثلاً: جزوه فصل اول', 'e.g. Chapter 1 lecture notes')} required /></label>
              <div className="form-two-col"><label className="field-label">{t('انتخاب درس', 'Select course')}<select value={uploadCourse} disabled={!managedCourses.length} onChange={(event) => setUploadCourse(event.target.value)}>{managedCourses.map((course) => <option value={course.id} key={course.id}>{courseName(course)}</option>)}</select></label><label className="field-label">{t('نوع محتوا', 'Resource type')}<select value={uploadType} onChange={(event) => setUploadType(event.target.value as UploadType)}><option value="notes">{t('جزوه درس', 'Lecture notes')}</option><option value="assignment">{t('تمرین', 'Assignment')}</option><option value="slides">{t('اسلاید آموزشی', 'Lecture slides')}</option><option value="sample">{t('نمونه سؤال', 'Sample questions')}</option></select></label></div>
              <button type="button" className={`drop-zone ${selectedFile ? 'has-file' : ''}`} onClick={() => fileInputRef.current?.click()}><span className="drop-icon"><CloudUpload size={22} /></span><b>{selectedFile ? uploadFileName : t('برای انتخاب فایل کلیک کن', 'Click to choose a file')}</b><small>{selectedFile ? formatBytes(selectedFile.size) : t('PDF، PPT، DOCX تا ۲۰ مگابایت', 'PDF, PPT, DOCX up to 20 MB')}</small><input ref={fileInputRef} type="file" accept=".pdf,.ppt,.pptx,.doc,.docx" hidden onChange={(event) => { const file = event.target.files?.[0] ?? null; setSelectedFile(file); setUploadFileName(file?.name ?? '') }} /></button>
              <button className="primary-button full" type="submit"><Plus size={17} /> {t('افزودن به منابع', 'Add to resources')}</button>
              <p className="form-footnote">{t('در این نسخه فایل فقط در فهرست نمایشی ثبت می‌شود و پس از اتصال فضای ذخیره‌سازی روی سرور قرار می‌گیرد.', 'This prototype only adds the file to the preview list. Server storage will be enabled after connecting a storage service.')}</p>
            </form>
          </section>
          <section className="surface-card admin-panel-card">
            <div className="card-heading"><div><div className="section-kicker">{t('کنترل انتشار', 'PUBLICATION CONTROL')}</div><h3>{t('راهنمای وضعیت فایل', 'File status guide')}</h3></div><div className="stat-icon green"><Eye size={18} /></div></div>
            <div className="admin-publication-guide"><div><span className="status-dot published"/><b>{t('منتشرشده', 'Published')}</b><small>{t('دانشجویان درس می‌توانند فایل را ببینند.', 'Students can see the resource.')}</small></div><div><span className="status-dot hidden"/><b>{t('پیش‌نویس / مخفی', 'Draft / hidden')}</b><small>{t('فایل فقط در پنل مدیریت نمایش داده می‌شود.', 'Only administrators can see the file.')}</small></div></div>
          </section>
        </div>
        <section className="surface-card admin-panel-card admin-table-card">
          <div className="card-heading"><div><div className="section-kicker">{t('فهرست فایل‌ها', 'RESOURCE INVENTORY')}</div><h3>{t('تمام منابع آموزشی', 'All learning resources')}</h3></div><span className="count-chip">{allMaterials.length}</span></div>
          <div className="search-box admin-table-search"><Search size={16} /><input value={adminMaterialSearch} onChange={(e) => setAdminMaterialSearch(e.target.value)} placeholder={t('جست‌وجوی نام فایل یا درس...', 'Search resource or course...')} /></div>
          <div className="admin-resource-list">{allMaterials.filter((material) => { const course = managedCourses.find((item) => item.id === material.courseId); return `${material.titleFa} ${material.titleEn} ${course?.fa ?? ''} ${course?.en ?? ''}`.toLowerCase().includes(adminMaterialSearch.toLowerCase()) }).map((material) => { const course = managedCourses.find((item) => item.id === material.courseId); const hidden = hiddenMaterialIds.includes(material.id); return <div className="admin-resource-row" key={material.id}><div className={`file-icon ${material.format.toLowerCase() === 'pdf' ? 'pdf' : 'generic'}`}><FileText size={17} /></div><span className="admin-resource-main"><b>{t(material.titleFa, material.titleEn)}</b><small>{course ? courseName(course) : t('درس حذف‌شده', 'Deleted course')} · {t(material.typeFa, material.typeEn)}</small></span><span className={`admin-publication-status ${hidden ? 'is-hidden' : 'is-published'}`}><i />{hidden ? t('مخفی', 'Hidden') : t('منتشرشده', 'Published')}</span><span className="admin-resource-size">{material.size}</span><button className="icon-button" title={hidden ? t('انتشار برای دانشجو', 'Publish to students') : t('مخفی‌کردن از دانشجو', 'Hide from students')} onClick={() => toggleMaterialVisibility(material)}>{hidden ? <Eye size={16} /> : <EyeOff size={16} />}</button><button className="icon-button danger-icon" title={t('حذف فایل', 'Delete resource')} onClick={() => deleteMaterial(material)}><Trash2 size={16} /></button></div> })}</div>
          {allMaterials.filter((material) => { const course = managedCourses.find((item) => item.id === material.courseId); return `${material.titleFa} ${material.titleEn} ${course?.fa ?? ''} ${course?.en ?? ''}`.toLowerCase().includes(adminMaterialSearch.toLowerCase()) }).length === 0 && <div className="empty-state"><FileStack size={24} />{t('فایلی با این عبارت پیدا نشد.', 'No matching resources found.')}</div>}
        </section>
      </>}

      {adminTab === 'students' && <>
        <div className="admin-section-heading"><div><div className="section-kicker">{t('اعضای سامانه', 'PORTAL MEMBERS')}</div><h2>{t('مدیریت دانشجویان', 'Student management')}</h2><p>{t('درخواست‌های عضویت را بررسی و وضعیت حساب‌ها را مدیریت کن.', 'Review membership requests and manage student account status.')}</p></div><span className="count-chip">{students.length} {t('دانشجو', 'students')}</span></div>
        <div className="admin-student-summary"><div><span>{t('همه حساب‌ها', 'All accounts')}</span><b>{students.length}</b></div><div><span>{t('تأییدشده', 'Approved')}</span><b>{students.filter((item) => item.status === 'active').length}</b></div><div><span>{t('در انتظار', 'Pending')}</span><b>{students.filter((item) => item.status === 'pending').length}</b></div><div><span>{t('تعلیق‌شده', 'Suspended')}</span><b>{students.filter((item) => item.status === 'suspended').length}</b></div></div>
        <section className="surface-card admin-panel-card admin-table-card">
          <div className="admin-table-toolbar"><div className="search-box admin-table-search"><Search size={16} /><input value={adminStudentSearch} onChange={(e) => setAdminStudentSearch(e.target.value)} placeholder={t('جست‌وجوی نام، کد یا ایمیل...', 'Search name, ID or email...')} /></div><select className="admin-status-filter" value={studentStatusFilter} onChange={(e) => setStudentStatusFilter(e.target.value as 'all' | StudentStatus)}><option value="all">{t('همه وضعیت‌ها', 'All statuses')}</option><option value="pending">{t('در انتظار', 'Pending')}</option><option value="active">{t('تأییدشده', 'Approved')}</option><option value="suspended">{t('تعلیق‌شده', 'Suspended')}</option></select></div>
          <div className="admin-student-list">{students.filter((student) => (studentStatusFilter === 'all' || student.status === studentStatusFilter) && `${student.name} ${student.studentId} ${student.email} ${student.major}`.toLowerCase().includes(adminStudentSearch.toLowerCase())).map((student) => <div className="admin-student-row" key={student.id}><div className="admin-student-avatar">{student.name.slice(0, 1)}</div><span className="admin-student-main"><b>{student.name}</b><small>{student.studentId} · {student.email}</small></span><span className="admin-student-major">{student.major}</span><span className={`admin-status-pill ${student.status}`}>{adminStatusLabel(student.status)}</span><div className="admin-student-actions">{student.status !== 'active' && <button className="admin-approve-button" onClick={() => updateStudentStatus(student, 'active')}><Check size={14} />{t('تأیید', 'Approve')}</button>}{student.status === 'active' ? <button className="icon-button danger-icon" title={t('تعلیق حساب', 'Suspend account')} onClick={() => updateStudentStatus(student, 'suspended')}><UserX size={16} /></button> : student.status === 'suspended' ? <button className="icon-button" title={t('فعال‌سازی حساب', 'Reactivate account')} onClick={() => updateStudentStatus(student, 'active')}><UserCheck size={16} /></button> : <button className="icon-button" title={t('تعلیق حساب', 'Suspend account')} onClick={() => updateStudentStatus(student, 'suspended')}><UserX size={16} /></button>}</div></div>)}</div>
          {students.filter((student) => (studentStatusFilter === 'all' || student.status === studentStatusFilter) && `${student.name} ${student.studentId} ${student.email} ${student.major}`.toLowerCase().includes(adminStudentSearch.toLowerCase())).length === 0 && <div className="empty-state"><Users size={24} />{t('دانشجویی با این مشخصات پیدا نشد.', 'No matching students found.')}</div>}
        </section>
      </>}

      {adminTab === 'announcements' && <>
        <div className="admin-section-heading"><div><div className="section-kicker">{t('ارتباط با دانشجویان', 'STUDENT COMMUNICATION')}</div><h2>{t('مدیریت اطلاعیه‌ها', 'Announcement management')}</h2><p>{t('خبرها و اطلاعیه‌های آموزشی را برای صفحه دانشجو منتشر کن.', 'Publish academic news and updates to the student portal.')}</p></div><span className="count-chip">{managedAnnouncements.length} {t('اطلاعیه', 'notices')}</span></div>
        <div className="admin-announcement-grid">
          <section className="surface-card admin-panel-card">
            <div className="card-heading"><div><div className="section-kicker">{t('اطلاعیه جدید', 'NEW ANNOUNCEMENT')}</div><h3>{t('نوشتن اطلاعیه دو‌زبانه', 'Create a bilingual notice')}</h3></div><div className="stat-icon orange"><Megaphone size={18} /></div></div>
            <form className="admin-form" onSubmit={publishAnnouncement}>
              <label className="field-label">{t('عنوان فارسی', 'Persian title')}<input value={noticeTitleFa} onChange={(e) => setNoticeTitleFa(e.target.value)} placeholder={t('عنوان اطلاعیه را بنویسید', 'Announcement title')} /></label>
              <label className="field-label">{t('عنوان انگلیسی', 'English title')}<input dir="ltr" value={noticeTitleEn} onChange={(e) => setNoticeTitleEn(e.target.value)} placeholder="Announcement title" /></label>
              <label className="field-label">{t('متن فارسی', 'Persian message')}<textarea rows={3} value={noticeBodyFa} onChange={(e) => setNoticeBodyFa(e.target.value)} placeholder={t('متن اطلاعیه...', 'Announcement message...')} /></label>
              <label className="field-label">{t('متن انگلیسی', 'English message')}<textarea dir="ltr" rows={3} value={noticeBodyEn} onChange={(e) => setNoticeBodyEn(e.target.value)} placeholder="Announcement message..." /></label>
              <label className="field-label">{t('رنگ دسته‌بندی', 'Category color')}<select value={noticeTone} onChange={(e) => setNoticeTone(e.target.value as 'blue' | 'violet' | 'green')}><option value="blue">{t('آبی', 'Blue')}</option><option value="violet">{t('بنفش', 'Violet')}</option><option value="green">{t('سبز', 'Green')}</option></select></label>
              <button type="submit" className="primary-button full"><Send size={15} />{t('انتشار اطلاعیه', 'Publish announcement')}</button>
            </form>
          </section>
          <section className="surface-card admin-panel-card">
            <div className="card-heading"><div><div className="section-kicker">{t('آرشیو اطلاعیه‌ها', 'NOTICE ARCHIVE')}</div><h3>{t('اطلاعیه‌های منتشرشده', 'Published announcements')}</h3></div></div>
            <div className="admin-notice-list">{managedAnnouncements.map((notice) => <article className="admin-notice-row" key={notice.id}><span className={`announcement-symbol ${notice.tone}`}><Megaphone size={17} /></span><div><b>{t(notice.titleFa, notice.titleEn)}</b><small>{t(notice.dateFa, notice.dateEn)}</small><p>{t(notice.bodyFa, notice.bodyEn)}</p></div><button className="icon-button danger-icon" title={t('حذف اطلاعیه', 'Delete notice')} onClick={() => deleteAnnouncement(notice)}><Trash2 size={15} /></button></article>)}</div>
          </section>
        </div>
      </>}

      {adminTab === 'access' && <>
        <div className="admin-section-heading"><div><div className="section-kicker">{t('امنیت و مجوزها', 'SECURITY & PERMISSIONS')}</div><h2>{t('مدیران و سطح دسترسی', 'Admins & access control')}</h2><p>{t('نقش‌های مدیریتی و محدوده فعالیت هر مدیر را مرور کن.', 'Review administrator roles and their permission scope.')}</p></div><span className="admin-badge"><Shield size={15} />{t('مدیریت نقش‌ها', 'Role management')}</span></div>
        <div className="admin-access-banner"><ShieldCheck size={22} /><div><b>{t('اصل دسترسی حداقلی', 'Principle of least privilege')}</b><p>{t('به هر مدیر فقط مجوزهای موردنیاز وظیفه‌اش داده شود. این تنظیمات در نسخه واقعی باید سمت سرور اعمال شوند.', 'Give each administrator only the permissions required for their role. These rules must be enforced on the server in production.')}</p></div></div>
        <section className="surface-card admin-panel-card">
          <div className="card-heading"><div><div className="section-kicker">{t('اعضای تیم مدیریت', 'ADMIN TEAM')}</div><h3>{t('حساب‌های مدیریتی', 'Administrator accounts')}</h3></div><span className="count-chip">{staffMembers.length} {t('مدیر', 'admins')}</span></div>
          <form className="admin-invite-form" onSubmit={inviteStaffMember}>
            <label className="field-label">{t('نام مدیر', 'Administrator name')}<input value={newStaffName} onChange={(e) => setNewStaffName(e.target.value)} placeholder={t('نام و نام خانوادگی', 'Full name')} /></label>
            <label className="field-label">{t('ایمیل سازمانی', 'Organization email')}<input dir="ltr" type="email" value={newStaffEmail} onChange={(e) => setNewStaffEmail(e.target.value)} placeholder="name@noma.edu" /></label>
            <label className="field-label">{t('نقش', 'Role')}<select value={newStaffRole} onChange={(e) => setNewStaffRole(e.target.value as 'academic' | 'content')}><option value="academic">{t('مدیر آموزشی', 'Academic manager')}</option><option value="content">{t('مدیر محتوا', 'Content editor')}</option></select></label>
            <button type="submit" className="primary-button"><Plus size={15} />{t('افزودن مدیر', 'Add administrator')}</button>
          </form>
          <div className="admin-staff-list">{staffMembers.map((staff) => <div className="admin-staff-row" key={staff.id}><div className="admin-staff-avatar"><UserCog size={18} /></div><span className="admin-staff-main"><b>{staff.name}</b><small>{staff.email}</small></span><span className="admin-staff-role"><b>{t(staff.roleFa, staff.roleEn)}</b><small>{t(staff.scopeFa, staff.scopeEn)}</small></span><span className={`admin-status-pill ${staff.active ? 'active' : 'suspended'}`}>{staff.active ? t('فعال', 'Active') : t('غیرفعال', 'Inactive')}</span><button className="secondary-button" onClick={() => { setStaffMembers((items) => items.map((item) => item.id === staff.id ? { ...item, active: !item.active } : item)); addAdminActivity(staff.active ? `دسترسی ${staff.name} غیرفعال شد.` : `دسترسی ${staff.name} فعال شد.`, staff.active ? `${staff.name}'s access was disabled.` : `${staff.name}'s access was enabled.`) }}>{staff.active ? t('غیرفعال‌سازی', 'Disable') : t('فعال‌سازی', 'Enable')}</button></div>)}</div>
        </section>
        <section className="surface-card admin-panel-card admin-permission-card"><div className="card-heading"><div><div className="section-kicker">{t('چک‌لیست امنیت', 'SECURITY CHECKLIST')}</div><h3>{t('موارد ضروری پیش از انتشار', 'Before production')}</h3></div></div><div className="admin-permission-grid"><div><CheckCircle2 size={17} /><span><b>{t('احراز هویت چندمرحله‌ای مدیران', 'Admin multi-factor authentication')}</b><small>{t('فعال‌سازی برای حساب‌های دارای دسترسی حساس', 'Enable for privileged accounts')}</small></span></div><div><CheckCircle2 size={17} /><span><b>{t('ثبت رویدادهای مدیریتی', 'Admin audit logs')}</b><small>{t('ثبت عامل، زمان و نوع هر تغییر', 'Record actor, time and every change')}</small></span></div><div><CheckCircle2 size={17} /><span><b>{t('محدودیت آپلود فایل', 'Upload restrictions')}</b><small>{t('بررسی نوع، حجم و محتوای فایل در سرور', 'Validate file type, size and content on server')}</small></span></div><div><CheckCircle2 size={17} /><span><b>{t('کنترل دسترسی سمت سرور', 'Server-side access control')}</b><small>{t('عدم اتکا به مخفی‌کردن دکمه‌ها در رابط کاربری', 'Never rely on hiding UI buttons')}</small></span></div></div></section>
      </>}
    </>
  )

  const renderProfile = () => (
    <>
      <div className="page-intro"><div><div className="section-kicker">{t('تنظیمات شخصی', 'PERSONAL SETTINGS')}</div><h1>{t('حساب کاربری', 'My profile')}</h1><p>{t('اطلاعات حساب و تنظیمات زبان را مدیریت کن.', 'Manage your account details and language preference.')}</p></div></div>
      <div className="profile-layout"><section className="surface-card profile-card"><div className="profile-cover" /><div className="profile-main"><div className="profile-avatar">A</div><div><h2>{t('دانشجو', 'Student')}</h2><span>{t('حساب دانشجویی · پیش‌نمایش', 'Student account · Preview')}</span></div></div><div className="profile-fields"><div><span>{t('شماره دانشجویی', 'Student ID')}</span><b>۱۴۰۵۱۲۳۴۵</b></div><div><span>{t('ایمیل دانشگاهی', 'University email')}</span><b>student@university.edu</b></div><div><span>{t('رشته تحصیلی', 'Major')}</span><b>{t('مهندسی کامپیوتر', 'Computer Engineering')}</b></div><div><span>{t('نیم‌سال تحصیلی', 'Current semester')}</span><b>{t('نیم‌سال اول ۱۴۰۵', 'Fall 2026')}</b></div></div><button className="secondary-button full" onClick={() => setAuthMode('login')}>{t('ورود با حساب دیگر', 'Sign in with another account')} <LogOut size={15} /></button></section><section className="surface-card settings-card"><div className="card-heading"><div><div className="section-kicker">{t('ترجیحات', 'PREFERENCES')}</div><h3>{t('تنظیمات سامانه', 'Platform preferences')}</h3></div><Settings size={19} /></div><div className="setting-row"><div className="setting-icon"><Globe2 size={18} /></div><span><b>{t('زبان رابط کاربری', 'Interface language')}</b><small>{t('زبان نمایش منوها و محتوا', 'Choose your display language')}</small></span><div className="language-switch small-switch"><button className={isFa ? 'active' : ''} onClick={() => setLanguage('fa')}>فا</button><button className={!isFa ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button></div></div><div className="setting-row"><div className="setting-icon"><Bell size={18} /></div><span><b>{t('اطلاع‌رسانی‌ها', 'Notifications')}</b><small>{t('دریافت خبرهای آموزشی و به‌روزرسانی‌ها', 'Academic news and updates')}</small></span><span className="status-switch"><Check size={12} /></span></div><div className="setting-row"><div className="setting-icon">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</div><span><b>{t('حالت نمایش', 'Appearance')}</b><small>{theme === 'dark' ? t('حالت تاریک فعال است', 'Dark mode is on') : t('حالت روشن فعال است', 'Light mode is on')}</small></span><button type="button" className="theme-setting-button" onClick={toggleTheme}>{theme === 'dark' ? t('روشن', 'Light') : t('تاریک', 'Dark')}</button></div><div className="setting-row"><div className="setting-icon"><ShieldCheck size={18} /></div><span><b>{t('حریم خصوصی', 'Privacy')}</b><small>{t('مدیریت اطلاعات حساب دانشجویی', 'Manage your student account details')}</small></span><ChevronLeft size={16} /></div></section></div>
    </>
  )

  const renderAuth = () => (
    <div className={`noma-auth-screen ${theme === 'dark' ? 'theme-dark' : ''}`} dir={direction}>
      <header className="noma-auth-topbar">
        <div className="noma-auth-brand">
          <div className="noma-auth-brand-mark"><GraduationCap size={22} /></div>
          <span><b>NOMA</b><small>{t('پورتال منابع دانشگاهی', 'UNIVERSITY RESOURCE PORTAL')}</small></span>
        </div>
        <div className="noma-auth-top-actions">
          <PwaInstallButton language={language} />
          <button type="button" className="noma-auth-back" onClick={() => { setAuthMode(null); navigate('dashboard') }}>
            {isFa ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
            {t('بازگشت به سامانه', 'Back to portal')}
          </button>
          <button type="button" className="theme-toggle icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="language-switch noma-auth-language">
            <button type="button" className={isFa ? 'active' : ''} onClick={() => setLanguage('fa')}>فا</button>
            <button type="button" className={!isFa ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
          </div>
        </div>
      </header>

      <main className="noma-auth-main">
        <div className={`noma-auth-container ${authMode === 'register' ? 'is-register' : ''}`}>
          <div className="noma-auth-mobile-tabs" role="tablist" aria-label={t('انتخاب ورود یا ثبت‌نام', 'Choose sign in or registration')}>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'login'}
              className={authMode === 'login' ? 'active' : ''}
              onClick={() => setAuthMode('login')}
            >
              {t('ورود', 'Login')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'register'}
              className={authMode === 'register' ? 'active' : ''}
              onClick={() => setAuthMode('register')}
            >
              {t('ثبت‌نام', 'Register')}
            </button>
          </div>
          <div className="noma-auth-form-box login">
            <form onSubmit={handleAuthSubmit}>
              <h1>{t('ورود', 'Login')}</h1>
              <div className="noma-auth-input-box input-ltr">
                <input name="identity" type="text" dir="ltr" autoComplete="username" placeholder={t('شماره دانشجویی یا ایمیل دانشگاهی', 'Student ID or university email')} aria-label={t('شماره دانشجویی یا ایمیل دانشگاهی', 'Student ID or university email')} required />
                <UserRound aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box input-ltr">
                <input name="password" type="password" dir="ltr" autoComplete="current-password" placeholder={t('رمز عبور', 'Password')} aria-label={t('رمز عبور', 'Password')} required />
                <LockKeyhole aria-hidden="true" />
              </div>
              <div className="noma-auth-forgot-link">
                <button type="button" onClick={() => showToast(t('بازیابی رمز عبور پس از اتصال سرویس دانشگاه فعال می‌شود.', 'Password recovery will be enabled after the university service is connected.'))}>
                  {t('رمز عبور را فراموش کرده‌اید؟', 'Forgot password?')}
                </button>
              </div>
              <button className="noma-auth-submit" type="submit">{t('ورود به سامانه', 'Sign in')}</button>
              <p className="noma-auth-note">{t('دسترسی ویژه دانشجویان دانشگاه', 'Exclusive access for university students')}</p>
            </form>
          </div>

          <div className="noma-auth-form-box register">
            <form onSubmit={handleAuthSubmit}>
              <h1>{t('ثبت‌نام', 'Registration')}</h1>
              <div className="noma-auth-input-box">
                <input name="fullName" type="text" autoComplete="name" placeholder={t('نام و نام خانوادگی', 'Full name')} aria-label={t('نام و نام خانوادگی', 'Full name')} required />
                <UserRound aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box input-ltr">
                <input name="studentId" type="text" dir="ltr" inputMode="numeric" autoComplete="off" placeholder={t('شماره دانشجویی', 'Student ID')} aria-label={t('شماره دانشجویی', 'Student ID')} required />
                <GraduationCap aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box input-ltr">
                <input name="email" type="email" dir="ltr" autoComplete="email" placeholder={t('ایمیل دانشگاهی', 'University email')} aria-label={t('ایمیل دانشگاهی', 'University email')} required />
                <Mail aria-hidden="true" />
              </div>
              <div className="noma-auth-input-box input-ltr">
                <input name="newPassword" type="password" dir="ltr" autoComplete="new-password" minLength={8} placeholder={t('رمز عبور (حداقل ۸ کاراکتر)', 'Password (at least 8 characters)')} aria-label={t('رمز عبور', 'Password')} required />
                <LockKeyhole aria-hidden="true" />
              </div>
              <label className="noma-auth-check">
                <input type="checkbox" required />
                <span>{t('تأیید می‌کنم دانشجوی این دانشگاه هستم.', 'I confirm that I am a student of this university.')}</span>
              </label>
              <button className="noma-auth-submit" type="submit">{t('ایجاد حساب دانشجویی', 'Create student account')}</button>
              <p className="noma-auth-note">{t('تأیید عضویت دانشگاهی در نسخه نهایی انجام می‌شود.', 'University membership will be verified in the production version.')}</p>
            </form>
          </div>

          <div className="noma-auth-title-box">
            <div className="noma-auth-title left">
              <h2>{t('سلام، خوش آمدی!', 'Hello, Welcome!')}</h2>
              <p>{t('هنوز حساب کاربری نداری؟', "Don't have an account?")}</p>
              <button type="button" className="noma-auth-switch-button" onClick={() => setAuthMode('register')}>{t('ثبت‌نام', 'Register')}</button>
            </div>
            <div className="noma-auth-title right">
              <h2>{t('خوش برگشتی!', 'Welcome back!')}</h2>
              <p>{t('قبلاً ثبت‌نام کرده‌ای؟', 'Already have an account?')}</p>
              <button type="button" className="noma-auth-switch-button" onClick={() => setAuthMode('login')}>{t('ورود', 'Login')}</button>
            </div>
          </div>
        </div>
        <p className="noma-auth-footer">© 2026 NOMA · {t('سامانه منابع آموزشی دانشگاه', 'University learning resources')}</p>
      </main>
    </div>
  )

  if (authMode) return <>{renderAuth()}{toast && <div className="toast-message"><Check size={17} />{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}</>

  return (
    <div className={`app-shell ${theme === 'dark' ? 'theme-dark' : ''}`} dir={direction}>
      {mobileMenuOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)} />}
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="brand-lockup"><div className="brand-mark"><GraduationCap size={24} /></div><div><b>NOMA</b><small>{t('پورتال دانشگاهی', 'UNIVERSITY PORTAL')}</small></div><button className="mobile-close icon-button" onClick={() => setMobileMenuOpen(false)}><X size={18} /></button></div>
        <div className="sidebar-label">{t('فضای دانشجو', 'STUDENT SPACE')}</div>
        <nav className="main-nav">{sidebarItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}><Icon size={18} strokeWidth={1.85} /><span>{t(item.label, item.en)}</span>{item.id === 'announcements' && <i className="nav-count">۳</i>}</button> })}</nav>
        {adminPreviewEnabled && <><div className="sidebar-divider" /><div className="sidebar-label">{t('پیش‌نمایش مدیریت', 'ADMIN PREVIEW')}</div><button className={`nav-item admin-nav ${view === 'admin' ? 'active' : ''}`} onClick={() => navigate('admin')}><ShieldCheck size={18} /><span>{t('پنل مدیریت', 'Admin workspace')}</span><span className="demo-tag">DEMO</span></button></>}
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><b>{t('نیاز به راهنمایی داری؟', 'Need some help?')}</b><span>{t('راهنمای سامانه را مرور کن.', 'Read the portal guide.')}</span><button onClick={() => showToast(t('راهنمای سامانه در نسخه بعدی اضافه می‌شود.', 'The help guide will be added in a future version.'))}>{t('مرکز راهنما', 'Help center')} {isFa ? <ArrowLeft size={13} /> : <ArrowRight size={13} />}</button></div><button className="nav-item profile-nav" onClick={() => navigate('profile')}><div className="mini-avatar">A</div><span><b>{t('دانشجو', 'Student')}</b><small>{t('حساب دانشگاهی', 'University account')}</small></span><MoreHorizontal size={18} /></button></div>
      </aside>

      <div className="main-column">
        <header className="topbar"><div className="topbar-start"><button className="mobile-menu-button icon-button" onClick={() => setMobileMenuOpen(true)}><Menu size={20} /></button><div className="breadcrumbs"><span>{t('پورتال دانشگاهی', 'University portal')}</span><ChevronLeft size={14} /><b>{pageTitle[view]}</b></div></div><div className="topbar-actions"><label className="top-search"><Search size={16} /><input value={query} onChange={(event) => { setQuery(event.target.value); if (view === 'dashboard') setView('library') }} placeholder={t('جست‌وجو...', 'Search...')} /><kbd>⌘ K</kbd></label><PwaInstallButton language={language} /><button type="button" className="theme-toggle icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button><div className="language-switch"><button className={isFa ? 'active' : ''} onClick={() => setLanguage('fa')}>فا</button><button className={!isFa ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button></div><button className="icon-button notification-button" onClick={() => navigate('announcements')} aria-label={t('اطلاعیه‌ها', 'Notifications')}><Bell size={18} /><i /></button><button className="top-avatar" onClick={() => navigate('profile')}>A</button></div></header>
        <main className="page-content">
          <div className="demo-strip"><span><Sparkles size={14} /> {t('نسخه نمایشی رابط کاربری', 'UI PREVIEW')}</span><span>{t('داده‌ها نمونه هستند؛ ورود، آپلود و ذخیره‌سازی واقعی بعداً متصل می‌شوند.', 'Sample data only. Real authentication, uploads and storage will be connected later.')}</span><button onClick={() => setAuthMode('login')}>{t('ورود / ثبت‌نام', 'Sign in / Register')} <ArrowUpRight size={14} /></button><button className="demo-admin-button" onClick={() => { setAdminPreviewEnabled(true); setAdminTab('overview'); navigate('admin') }}>{t('پیش‌نمایش ادمین', 'Admin preview')} <ShieldCheck size={14} /></button></div>
          {view === 'dashboard' && renderDashboard()}
          {view === 'courses' && renderCourses()}
          {view === 'library' && renderLibrary()}
          {view === 'announcements' && renderAnnouncements()}
          {view === 'course' && renderCourseDetail()}
          {view === 'admin' && renderAdmin()}
          {view === 'profile' && renderProfile()}
          <footer className="page-footer"><span>© 2026 NOMA · {t('پورتال منابع آموزشی دانشگاه', 'University learning resources portal')}</span><span>{t('ساخته‌شده برای یادگیری بهتر', 'Designed for better learning')} <span className="footer-spark">✳</span></span></footer>
        </main>
      </div>
      {toast && <div className="toast-message"><Check size={17} />{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}
    </div>
  )
}
