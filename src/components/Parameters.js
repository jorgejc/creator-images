import React from 'react'
import {ns} from '../const/numImages'
import {sizes} from '../const/sizeImages'
import { 
    accessories,
    distinctiveMarks,
    eyebrowsShape,
    facialHair,
    YES_NO,
    genre,
    faceShape,
    hairColor,
    hairLength,
    hairShape,
    lipThickness,
    noseShape,
    eyesColor,
    eyesShape,
    eyesSize,
    race,
    skin
} from '../const/database'
import Divider from './Divider'

export default function Parameters({
    parameters, 
    postCreateImage, 
    handleChange,
    loading
}) {
    const submit = (e) => {
        e.preventDefault();
        postCreateImage()
    }

    const changeField = (e) => handleChange(e)

    const renderSelect = (name, label, options, ariaLabel = label) => (
        <div className="mb-3">
            <label htmlFor={name} className="form-label">
                {label}
            </label>
            <select
                id={name}
                onChange={changeField}
                name={name}
                value={parameters[name]}
                className="form-select"
                aria-label={ariaLabel}
            >
                {options.map((option) => (
                    <option key={option.key} value={option.value}>
                        {option.value}
                    </option>
                ))}
            </select>
        </div>
    )

  return (
    <form onSubmit={submit}>
        <div className="mb-3">
        <label htmlFor="genre" className="form-label fw-bold">
            Genre:
        </label>
            <select
                onChange={changeField}
                name="genre" 
                id="genre"
                value={parameters.genre}
                className="form-select" 
                aria-label="Genre"
            >
                {genre.map(g => {
                    return (
                        <option key={g.key} value={g.value}>{g.value}</option> 
                    )
                })}
            </select>
        </div>
        <div className="mb-3">
        <label htmlFor="race" className="form-label fw-bold">
            Race:
        </label>
            <select
                onChange={changeField}
                name="race" 
                id="race"
                value={parameters.race}
                className="form-select" 
                aria-label="Race"
            >
                {race.map(r => {
                    return (
                        <option key={r.key} value={r.value}>{r.value}</option> 
                    )
                })}
            </select>
        </div>
        <div className="mb-3">
        <label htmlFor="skin" className="form-label fw-bold">
            Skin:
        </label>
            <select
                onChange={changeField}
                name="skin" 
                id="skin"
                value={parameters.skin}
                className="form-select" 
                aria-label="Skin"
            >
                {skin.map(s => {
                    return (
                        <option key={s.key} value={s.value}>{s.value}</option> 
                    )
                })}
            </select>
        </div>
        <div className="mb-3">
        <label htmlFor="faceShape" className="form-label fw-bold">
            Face Shape:
        </label>
            <select
                onChange={changeField}
                name="faceShape" 
                id="faceShape"
                value={parameters.faceShape}
                className="form-select" 
                aria-label="face Shape"
            >
                {faceShape.map(f => {
                    return (
                        <option key={f.key} value={f.value}>{f.value}</option> 
                    )
                })}
            </select>
        </div>
        <div className="mb-3">
        <label htmlFor="noseShape" className="form-label fw-bold">
            Nose Shape:
        </label>
            <select
                onChange={changeField}
                name="noseShape" 
                id="noseShape"
                value={parameters.noseShape}
                className="form-select" 
                aria-label="Nose Shape"
            >
                {noseShape.map(n => {
                    return (
                        <option key={n.key} value={n.value}>{n.value}</option> 
                    )
                })}
            </select>
        </div>
        <div className="row row-cols-1 row-cols-md-2 g-4">
        <div className="col">
            <div className="card">
                <div className="fw-bold card-header bg-transparent border-success">
                    Eyes:
                </div>
                <div className="card-body text-success">
                <div className="container text-center">
                    <div className="row row-cols-2">
                        <div className="col">
                            {renderSelect('eyesColor', 'Color:', eyesColor, 'Eyes Color')}
                        </div>
                        <div className="col">
                            {renderSelect('eyesShape', 'Shape:', eyesShape, 'Eyes Shape')}
                        </div>
                        <div className="col">
                            {renderSelect('eyesSize', 'Size:', eyesSize, 'Eyes Size')}
                        </div>
                    </div>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-success"></div>
            </div>
        </div>
        <div className="col">
            <div className="card">
                    <div className="fw-bold card-header bg-transparent border-success">
                        Eyebrows:
                    </div>
                    <div className="card-body text-success">
                    <div className="container text-center">
                        <div className="row row-cols-2">
                            <div className="col">
                                {renderSelect('eyebrowsColor', 'Color:', hairColor, 'Eyebrows Color')}
                            </div>
                            <div className="col">
                                {renderSelect('eyebrowsShape', 'Shape:', eyebrowsShape, 'Eyebrows Shape')}
                            </div>
                            <div className="col">
                                {renderSelect('eyebrowsSize', 'Size:', eyesSize, 'Eyebrows Size')}
                            </div>
                            <div className="col">
                                {renderSelect('eyebrowsNatural', 'Natural?:', YES_NO, 'Eyebrows Natural')}
                            </div>
                            <div className="col">
                                {renderSelect('eyebrowsJoined', 'Joined?:', YES_NO, 'Eyebrows Joined')}
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="card-footer bg-transparent border-success">
                    </div>
                </div>
        </div>
        <div className="col">
            <div className="card">
                <div className="fw-bold card-header bg-transparent border-success">
                    Ears:
                </div>
                <div className="card-body text-success">
                <div className="container text-center">
                    <div className="row row-cols-2">
                        <div className="col">
                            {renderSelect('earsColor', 'Color:', skin, 'Ears Color')}
                        </div>
                        <div className="col">
                            {renderSelect('earsShape', 'Shape:', eyesShape, 'Ears Shape')}
                        </div>
                        <div className="col">
                            {renderSelect('earsSize', 'Size:', eyesSize, 'Ears Size')}
                        </div>
                    </div>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-success"></div>
            </div>
        </div>
        <div className="col">
            <div className="card">
                <div className="fw-bold card-header bg-transparent border-success">
                    Mouth:
                </div>
                <div className="card-body text-success">
                <div className="container text-center">
                    <div className="row row-cols-2">
                        <div className="col">
                            {renderSelect('mouthColor', 'Color:', eyesColor, 'Mouth Color')}
                        </div>
                        <div className="col">
                            {renderSelect('mouthShape', 'Shape:', eyesShape, 'Mouth Shape')}
                        </div>
                        <div className="col">
                            {renderSelect('lipThickness', 'Lip Thickness:', lipThickness, 'Lip Thickness')}
                        </div>
                    </div>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-success"></div>
            </div>
        </div>
        <div className="col">
            <div className="card">
                <div className="fw-bold card-header bg-transparent border-success">
                    Hair:
                </div>
                <div className="card-body text-success">
                <div className="container text-center">
                    <div className="row row-cols-2">
                        <div className="col">
                            {renderSelect('hairColor', 'Color:', hairColor, 'Hair Color')}
                        </div>
                        <div className="col">
                            {renderSelect('hairShape', 'Shape:', hairShape, 'Hair Shape')}
                        </div>
                        <div className="col">
                            {renderSelect('hairLength', 'Length:', hairLength, 'Hair Length')}
                        </div>
                    </div>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-success"></div>
            </div>
        </div>
        </div>
        {renderSelect('facialHair', 'Facial hair:', facialHair, 'Facial Hair')}
        {renderSelect('distinctiveMarks', 'Distinctive marks:', distinctiveMarks, 'Distinctive Marks')}
        {renderSelect('accessories', 'Accessories:', accessories, 'Accessories')}
        <div className="mb-3">
            <label htmlFor="customPrompt" className="form-label fw-bold">
                Additional details for the generated image:
            </label>
            <textarea
                onChange={changeField}
                name="customPrompt"
                className="form-control"
                id="customPrompt"
                rows="3"
                value={parameters.customPrompt}
                placeholder="Example: frontal view, neutral background, high detail"
            />
        </div>
        <Divider />
    <div className="mb-3">
        <label htmlFor="n" className="form-label">
            Number Of Images to Generate
        </label>
        <select 
            onChange={changeField}
            name="n" 
            id="n"
            value={parameters.n}
            className="form-select" 
            aria-label="Cantidad imágenes"
        >
            {ns.map(n => {
                return (
                    <option key={n.key} value={n.value}>{n.value}</option> 
                )
            })}
        </select>
    </div>
    <div className="mb-3">
        <label htmlFor="size" className="form-label">
            Images Size
        </label>
        <select
            onChange={changeField}
            name="size" 
            id="size"
            value={parameters.size}
            className="form-select" 
            aria-label="Tamaño Imagenes"
        >
            {sizes.map(size => {
                return (
                    <option key={size.key} value={size.value}>{size.value}</option> 
                )
            })}
        </select>
    </div>
    <button type="submit" className="btn btn-primary" disabled={loading}>
        {
            loading 
            ?
            <div>
                <span 
                    className="spinner-grow spinner-grow-sm" 
                    role="status" 
                    aria-hidden="true"
                >
                </span>
                    Loading...
            </div>
            :
            <div>Send</div>
        }
    </button>
    </form>
  )
}
