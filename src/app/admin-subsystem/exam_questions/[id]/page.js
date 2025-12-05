// File: src/app/admin/exam_questions/[id]/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'

const STORAGE_BUCKET = 'exam-diagrams' // change if you pick a different bucket name

export default function EditQuestionsPage() {
  const router = useRouter()
  const params = useParams()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const [examTitle, setExamTitle] = useState('')
  const [questions, setQuestions] = useState([])

  // New question form state
  const [newQuestionText, setNewQuestionText] = useState('')
  const [newQuestionImageUrl, setNewQuestionImageUrl] = useState('')
  const [newOptionA, setNewOptionA] = useState('')
  const [newOptionAImageUrl, setNewOptionAImageUrl] = useState('')
  const [newOptionB, setNewOptionB] = useState('')
  const [newOptionBImageUrl, setNewOptionBImageUrl] = useState('')
  const [newOptionC, setNewOptionC] = useState('')
  const [newOptionCImageUrl, setNewOptionCImageUrl] = useState('')
  const [newOptionD, setNewOptionD] = useState('')
  const [newOptionDImageUrl, setNewOptionDImageUrl] = useState('')
  const [newOptionE, setNewOptionE] = useState('')
  const [newOptionEImageUrl, setNewOptionEImageUrl] = useState('')
  const [newCorrectOption, setNewCorrectOption] = useState('A')
  const [newPoints, setNewPoints] = useState(1)

  // ---------- Helper: upload image to Supabase Storage and return public URL ----------
  const uploadImageForExam = async (file, examId, questionId, slot) => {
    const ext = file.name.split('.').pop()
    const safeSlot = slot.replace(/[^a-zA-Z0-9_]/g, '')
    const fileName = `${questionId || 'new'}-${safeSlot}-${Date.now()}.${ext}`
    const filePath = `questions/${examId}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(filePath, file, { upsert: true })

    if (uploadError) {
      throw uploadError
    }

    const { data } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(filePath)

    return data.publicUrl
  }

  // ---------- Load exam + questions ----------
  useEffect(() => {
    const loadExamAndQuestions = async () => {
      setErrorMessage('')
      setSuccessMessage('')

      // 1) Load exam title
      const { data: exam, error: examError } = await supabase
        .from('exams')
        .select('title')
        .eq('id', examId)
        .single()

      if (examError || !exam) {
        console.error('Failed to load exam:', examError)
        setErrorMessage('Failed to load exam details.')
        setLoading(false)
        return
      }

      setExamTitle(exam.title)

      // 2) Load questions
      const { data: questionRows, error: qError } = await supabase
        .from('questions')
        .select('*')
        .eq('exam_id', examId)
        .order('order_index', { ascending: true })

      if (qError) {
        console.error('Failed to load questions:', qError)
        setErrorMessage('Failed to load questions.')
        setLoading(false)
        return
      }

      setQuestions(questionRows || [])
      setLoading(false)
    }

    if (examId) {
      loadExamAndQuestions()
    }
  }, [examId])

  const refreshQuestions = async () => {
    const { data: questionRows, error } = await supabase
      .from('questions')
      .select('*')
      .eq('exam_id', examId)
      .order('order_index', { ascending: true })

    if (error) {
      console.error('Failed to refresh questions:', error)
      setErrorMessage('Failed to refresh questions.')
      return
    }

    setQuestions(questionRows || [])
  }

  // ---------- New question: image uploads for question & options ----------
  const handleNewImageUpload = async (field, file) => {
    try {
      setSaving(true)
      setErrorMessage('')
      setSuccessMessage('')

      const url = await uploadImageForExam(file, examId, null, field)

      if (field === 'question_image') setNewQuestionImageUrl(url)
      if (field === 'option_a_image') setNewOptionAImageUrl(url)
      if (field === 'option_b_image') setNewOptionBImageUrl(url)
      if (field === 'option_c_image') setNewOptionCImageUrl(url)
      if (field === 'option_d_image') setNewOptionDImageUrl(url)
      if (field === 'option_e_image') setNewOptionEImageUrl(url)

      setSaving(false)
    } catch (error) {
      console.error('Failed to upload image:', error)
      setSaving(false)
      setErrorMessage('Failed to upload image.')
    }
  }

  // ---------- Create new question ----------
  const handleCreateQuestion = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrorMessage('')
    setSuccessMessage('')

    if (!newQuestionText.trim() && !newQuestionImageUrl) {
      setErrorMessage('Question text or an image is required.')
      setSaving(false)
      return
    }

    if (!newOptionA && !newOptionAImageUrl) {
      setErrorMessage('At least Option A must have text or an image.')
      setSaving(false)
      return
    }

    // Determine next order_index
    const nextOrderIndex =
      questions.length > 0
        ? Math.max(...questions.map(q => q.order_index || 0)) + 1
        : 1

    const { error } = await supabase
      .from('questions')
      .insert({
        exam_id: examId,
        question_text: newQuestionText,
        question_image_url: newQuestionImageUrl || null,
        option_a: newOptionA,
        option_a_image_url: newOptionAImageUrl || null,
        option_b: newOptionB,
        option_b_image_url: newOptionBImageUrl || null,
        option_c: newOptionC,
        option_c_image_url: newOptionCImageUrl || null,
        option_d: newOptionD,
        option_d_image_url: newOptionDImageUrl || null,
        option_e: newOptionE,
        option_e_image_url: newOptionEImageUrl || null,
        correct_option: (newCorrectOption || 'A').toUpperCase().charAt(0),
        points: newPoints || 1,
        order_index: nextOrderIndex,
        created_at: new Date(),
        updated_at: new Date(),
      })

    setSaving(false)

    if (error) {
      console.error('Failed to create question:', error)
      setErrorMessage('Failed to create question.')
      return
    }

    // Clear form
    setNewQuestionText('')
    setNewQuestionImageUrl('')
    setNewOptionA('')
    setNewOptionAImageUrl('')
    setNewOptionB('')
    setNewOptionBImageUrl('')
    setNewOptionC('')
    setNewOptionCImageUrl('')
    setNewOptionD('')
    setNewOptionDImageUrl('')
    setNewOptionE('')
    setNewOptionEImageUrl('')
    setNewCorrectOption('A')
    setNewPoints(1)

    setSuccessMessage('Question added successfully.')
    await refreshQuestions()
  }

  // ---------- Update existing question (text/metadata) ----------
  const handleUpdateQuestion = async (questionId, updated) => {
    setSaving(true)
    setErrorMessage('')
    setSuccessMessage('')

    const { error } = await supabase
      .from('questions')
      .update({
        question_text: updated.question_text,
        question_image_url: updated.question_image_url || null,
        option_a: updated.option_a,
        option_a_image_url: updated.option_a_image_url || null,
        option_b: updated.option_b,
        option_b_image_url: updated.option_b_image_url || null,
        option_c: updated.option_c,
        option_c_image_url: updated.option_c_image_url || null,
        option_d: updated.option_d,
        option_d_image_url: updated.option_d_image_url || null,
        option_e: updated.option_e,
        option_e_image_url: updated.option_e_image_url || null,
        correct_option: (updated.correct_option || 'A').toUpperCase().charAt(0),
        points: updated.points,
        order_index: updated.order_index,
        updated_at: new Date(),
      })
      .eq('id', questionId)

    setSaving(false)

    if (error) {
      console.error('Failed to update question:', error)
      setErrorMessage('Failed to update question.')
      return
    }

    setSuccessMessage('Question updated successfully.')
    await refreshQuestions()
  }

  // ---------- Existing question image upload ----------
  const handleExistingImageUpload = async (questionId, field, file) => {
    try {
      setSaving(true)
      setErrorMessage('')
      setSuccessMessage('')

      const url = await uploadImageForExam(file, examId, questionId, field)

      const { error } = await supabase
        .from('questions')
        .update({
          [field]: url,
          updated_at: new Date(),
        })
        .eq('id', questionId)

      setSaving(false)

      if (error) {
        console.error('Failed to update image field:', error)
        setErrorMessage('Failed to update image.')
        return
      }

      setSuccessMessage('Image updated successfully.')
      await refreshQuestions()
    } catch (err) {
      console.error('Image upload failed:', err)
      setSaving(false)
      setErrorMessage('Image upload failed.')
    }
  }

  // ---------- Delete question ----------
  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return

    setSaving(true)
    setErrorMessage('')
    setSuccessMessage('')

    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', questionId)

    setSaving(false)

    if (error) {
      console.error('Failed to delete question:', error)
      setErrorMessage('Failed to delete question.')
      return
    }

    setSuccessMessage('Question deleted.')
    await refreshQuestions()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-2xl"
      >
        Loading Questions...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-black"
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Edit Questions</h1>
        <p className="mb-6 text-lg text-gray-200">
          Exam: <span className="font-semibold">{examTitle}</span>
        </p>

        {errorMessage && <p className="mb-4 text-red-300 text-lg">{errorMessage}</p>}
        {successMessage && <p className="mb-4 text-green-300 text-lg">{successMessage}</p>}

        {/* EXISTING QUESTIONS LIST */}
        <div className="space-y-6 mb-10">
          {questions.length === 0 ? (
            <p className="text-lg">No questions added yet.</p>
          ) : (
            questions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                onSave={(updated) => handleUpdateQuestion(q.id, updated)}
                onDelete={() => handleDeleteQuestion(q.id)}
                onImageUpload={(field, file) =>
                  handleExistingImageUpload(q.id, field, file)
                }
              />
            ))
          )}
        </div>

        {/* NEW QUESTION FORM */}
        <div className="bg-white text-black rounded-xl shadow-lg p-6 max-w-3xl mb-12">
          <h2 className="text-xl font-bold mb-4">Add New Question</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleCreateQuestion}>
            {/* Question image + text */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-semibold">Question Diagram (optional)</label>
              {newQuestionImageUrl && (
                <img
                  src={newQuestionImageUrl}
                  alt="Question preview"
                  className="mb-2 max-h-40 object-contain border rounded-lg"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={e => {
                  const file = e.target.files?.[0]
                  if (file) handleNewImageUpload('question_image', file)
                }}
                className="w-full text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 font-semibold">Question Text (optional)</label>
              <textarea
                className="w-full p-3 rounded-lg bg-gray-100"
                rows={3}
                value={newQuestionText}
                onChange={e => setNewQuestionText(e.target.value)}
              />
            </div>

            {/* Options A–D: text + image each */}
            <OptionInputWithImage
              label="Option A"
              textValue={newOptionA}
              onTextChange={setNewOptionA}
              imageUrl={newOptionAImageUrl}
              onImageFile={file => handleNewImageUpload('option_a_image', file)}
            />

            <OptionInputWithImage
              label="Option B"
              textValue={newOptionB}
              onTextChange={setNewOptionB}
              imageUrl={newOptionBImageUrl}
              onImageFile={file => handleNewImageUpload('option_b_image', file)}
            />

            <OptionInputWithImage
              label="Option C"
              textValue={newOptionC}
              onTextChange={setNewOptionC}
              imageUrl={newOptionCImageUrl}
              onImageFile={file => handleNewImageUpload('option_c_image', file)}
            />

            <OptionInputWithImage
              label="Option D"
              textValue={newOptionD}
              onTextChange={setNewOptionD}
              imageUrl={newOptionDImageUrl}
              onImageFile={file => handleNewImageUpload('option_d_image', file)}
            />

            <OptionInputWithImage
              label="Option E"
              textValue={newOptionE}
              onTextChange={setNewOptionE}
              imageUrl={newOptionEImageUrl}
              onImageFile={file => handleNewImageUpload('option_e_image', file)}
            />

            {/* Correct + Points */}
            <div>
              <label className="block mb-2 font-semibold">Correct Option</label>
              <select
                className="w-full p-3 rounded-lg bg-gray-100"
                value={newCorrectOption}
                onChange={e => setNewCorrectOption(e.target.value)}
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="E">E</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-semibold">Points</label>
              <input
                type="number"
                className="w-full p-3 rounded-lg bg-gray-100"
                value={newPoints}
                onChange={e => setNewPoints(Number(e.target.value))}
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:scale-105 transition-transform"
              >
                {saving ? 'Saving...' : 'Add Question'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// Option input + image for NEW question
// ─────────────────────────────────────────────
function OptionInputWithImage({ label, textValue, onTextChange, imageUrl, onImageFile }) {
  return (
    <div>
      <label className="block mb-2 font-semibold">{label}</label>
      <input
        className="w-full p-3 rounded-lg bg-gray-100 mb-2"
        value={textValue}
        onChange={e => onTextChange(e.target.value)}
        placeholder={`${label} text (optional if image used)`}
      />
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`${label} preview`}
          className="mb-2 max-h-32 object-contain border rounded-lg"
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={e => {
          const file = e.target.files?.[0]
          if (file) onImageFile(file)
        }}
        className="w-full text-sm"
      />
    </div>
  )
}

// ─────────────────────────────────────────────
// Existing Question Card (edit + image upload)
// ─────────────────────────────────────────────
function QuestionCard({ question, onSave, onDelete, onImageUpload }) {
  const [local, setLocal] = useState({ ...question })
  const [saving, setSaving] = useState(false)

  const handleSaveClick = async () => {
    setSaving(true)
    await onSave(local)
    setSaving(false)
  }

  return (
    <div className="bg-white text-black rounded-xl shadow-lg p-6 max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Question image + text */}
        <div className="md:col-span-2">
          <label className="block mb-2 font-semibold">
            Question Diagram (#{local.order_index})
          </label>
          {local.question_image_url && (
            <img
              src={local.question_image_url}
              alt="Question diagram"
              className="mb-2 max-h-40 object-contain border rounded-lg"
            />
          )}
          <input
            type="file"
            accept="image/*"
            onChange={e => {
              const file = e.target.files?.[0]
              if (file) onImageUpload('question_image_url', file)
            }}
            className="w-full text-sm mb-2"
          />
          <label className="block mb-2 font-semibold">Question Text</label>
          <textarea
            className="w-full p-3 rounded-lg bg-gray-100"
            rows={3}
            value={local.question_text || ''}
            onChange={e => setLocal({ ...local, question_text: e.target.value })}
          />
        </div>

        {/* Options A–D */}
        <EditableOption
          label="Option A"
          textKey="option_a"
          imageKey="option_a_image_url"
          local={local}
          setLocal={setLocal}
          onImageUpload={onImageUpload}
        />
        <EditableOption
          label="Option B"
          textKey="option_b"
          imageKey="option_b_image_url"
          local={local}
          setLocal={setLocal}
          onImageUpload={onImageUpload}
        />
        <EditableOption
          label="Option C"
          textKey="option_c"
          imageKey="option_c_image_url"
          local={local}
          setLocal={setLocal}
          onImageUpload={onImageUpload}
        />
        <EditableOption
          label="Option D"
          textKey="option_d"
          imageKey="option_d_image_url"
          local={local}
          setLocal={setLocal}
          onImageUpload={onImageUpload}
        />
        <EditableOption
          label="Option E"
          textKey="option_e"
          imageKey="option_e_image_url"
          local={local}
          setLocal={setLocal}
          onImageUpload={onImageUpload}
        />

        {/* Correct / Points / Order */}
        <div>
          <label className="block mb-2 font-semibold">Correct Option</label>
          <select
            className="w-full p-3 rounded-lg bg-gray-100"
            value={local.correct_option || 'A'}
            onChange={e =>
              setLocal({
                ...local,
                correct_option: e.target.value.toUpperCase().charAt(0),
              })
            }
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Points</label>
          <input
            type="number"
            className="w-full p-3 rounded-lg bg-gray-100"
            value={local.points ?? 1}
            onChange={e =>
              setLocal({ ...local, points: Number(e.target.value) })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Order Index</label>
          <input
            type="number"
            className="w-full p-3 rounded-lg bg-gray-100"
            value={local.order_index || 1}
            onChange={e =>
              setLocal({ ...local, order_index: Number(e.target.value) })
            }
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col md:flex-row gap-3">
        <button
          onClick={handleSaveClick}
          disabled={saving}
          className="flex-1 py-2 bg-black text-white font-semibold rounded-lg hover:scale-105 transition-transform"
        >
          {saving ? 'Saving...' : 'Save Question'}
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="flex-1 py-2 bg-red-600 text-white font-semibold rounded-lg hover:scale-105 transition-transform"
        >
          Delete Question
        </button>
      </div>
    </div>
  )
}

function EditableOption({ label, textKey, imageKey, local, setLocal, onImageUpload }) {
  const textValue = local[textKey] || ''
  const imageUrl = local[imageKey] || ''

  return (
    <div>
      <label className="block mb-2 font-semibold">{label}</label>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`${label} diagram`}
          className="mb-2 max-h-32 object-contain border rounded-lg"
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={e => {
          const file = e.target.files?.[0]
          if (file) onImageUpload(imageKey, file)
        }}
        className="w-full text-sm mb-2"
      />
      <input
        className="w-full p-3 rounded-lg bg-gray-100"
        value={textValue}
        onChange={e =>
          setLocal({
            ...local,
            [textKey]: e.target.value,
          })
        }
        placeholder={`${label} text (optional if image used)`}
      />
    </div>
  )
}
