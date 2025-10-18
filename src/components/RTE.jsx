import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'
import envVar from '../envVariables.js'

function RTE({name,label,control,defaultValue=""}) {
  return (
    <div>
        {label && <label className=''>{label}</label>}
        <Controller
            name={name || "content"}
            control={control}
            render={({field:{onChange}})=>(
                <Editor
                    initialValue={defaultValue}
                    apiKey={envVar.richTextEditor_api_key}
                    init={
                        {
                            height: 500,
    menubar: true,
    plugins: [
      "advlist", "autolink", "lists", "link", "image", "charmap", "preview",
      "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
      "insertdatetime", "media", "table", "help", "wordcount"
    ],
    toolbar:
      "undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media | removeformat | code | help",
    content_style:
      "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
                        }
                    }
                    onEditorChange={onChange}
                />
            )}
        />
    </div>
  )
}

export default RTE