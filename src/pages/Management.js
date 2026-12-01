
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Management({ title, stateKey, actionPrefix, fields }) {
    const dispatch = useDispatch();

    const items = useSelector(state => state[stateKey] || []);
    const leagues = useSelector(state => state.leagues || []);
    const clubs = useSelector(state => state.clubs || []);

    const [form, setForm] = useState({});
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("name");
    const [error, setError] = useState("");

    // Change form values
    const handleChange = e => {
        const { name, value } = e.target;

        if (stateKey === "matches" && name === "leagueId") {
            setForm({
                ...form,
                leagueId: value,
                homeClubId: "",
                awayClubId: ""
            });
        } else {
            setForm({
                ...form,
                [name]: value
            });
        }

        setError("");
    };

    // Reset form
    const resetForm = () => {
        setForm({});
        setEditingId(null);
        setError("");
    };

    // Add or update item
    const handleSubmit = e => {
        e.preventDefault();

        const data = { ...form };

        // Convert number fields
        fields.forEach(field => {
            if (field.type === "number" && data[field.name] !== "") {
                data[field.name] = Number(data[field.name]);
            }
        });

        // Match verification
        if (stateKey === "matches") {
            if (Number(data.homeClubId) === Number(data.awayClubId)) {
                setError("Home Club et Away Club doivent être différents");
                return;
            }

            const homeClub = clubs.find(
                club => club.id === Number(data.homeClubId)
            );

            const awayClub = clubs.find(
                club => club.id === Number(data.awayClubId)
            );

            if (
                !homeClub ||
                !awayClub ||
                Number(homeClub.leagueId) !== Number(data.leagueId) ||
                Number(awayClub.leagueId) !== Number(data.leagueId)
            ) {
                setError("Les deux clubs doivent appartenir à la même League");
                return;
            }

            if (!data.status) {
                data.status = "À venir";
            }

            if (data.status === "À venir") {
                data.homeScore = null;
                data.awayScore = null;
            } else {
                data.homeScore = Number(data.homeScore);
                data.awayScore = Number(data.awayScore);
            }
        }

        // Update existing item
        if (editingId !== null) {
            dispatch({
                type: `UPDATE_${actionPrefix}`,
                payload: { ...data, id: editingId }
            });
        } else {
            // Add new item
            dispatch({
                type: `ADD_${actionPrefix}`,
                payload: {
                    ...data,
                    id: Date.now()
                }
            });
        }

        resetForm();
    };

    // Edit item
    const handleEdit = item => {
        setForm({ ...item });
        setEditingId(item.id);
        setError("");
        window.scrollTo(0, 0);
    };

    // Delete item
    const handleDelete = id => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            dispatch({
                type: `DELETE_${actionPrefix}`,
                payload: id
            });
        }
    };

    // Get select options
    const getOptions = field => {
        if (typeof field.options === "function") {
            return field.options(form);
        }

        return field.options || [];
    };

    // Search and filter
    const filteredItems = items.filter(item => {
        const matchesSearch = fields.some(field => {
            const value = item[field.name];

            const textValue =
                value && typeof value === "object"
                    ? value.display_name || value.year || ""
                    : value ?? "";

            return String(textValue)
                .toLowerCase()
                .includes(search.toLowerCase());
        });

        let matchesFilter = true;

        if (filter !== "all") {
            if (stateKey === "clubs") {
                matchesFilter = String(item.leagueId) === filter;
            } else if (stateKey === "players") {
                matchesFilter = String(item.clubId) === filter;
            } else if (stateKey === "matches") {
                matchesFilter = item.status === filter;
            }
        }

        return matchesSearch && matchesFilter;
    });

    // Sort items
    const sortedItems = [...filteredItems].sort((a, b) => {
        if (sort === "date") {
            return new Date(a.date) - new Date(b.date);
        }

        return String(a[sort] ?? "").localeCompare(
            String(b[sort] ?? "")
        );
    });

    // Display object values safely
    const getDisplayValue = value => {
        if (value === null || value === undefined || value === "") {
            return "-";
        }

        if (typeof value === "object") {
            return value.display_name || value.year || "-";
        }

        return String(value);
    };

    return (
        <main className="container">

            <div className="page-heading">
                <div>
                    <h1>{title} Management</h1>
                    <p>Total: {items.length}</p>
                </div>
            </div>

            {/* Add and Edit Form */}
            <form className="management-form" onSubmit={handleSubmit}>
                <h2>
                    {editingId !== null ? "Edit" : "Add"} {title}
                </h2>

                {error && <p className="error">{error}</p>}

                {fields.map(field => (
                    <div key={field.name}>
                        <label>{field.label}</label>

                        {field.options ? (
                            <select
                                name={field.name}
                                value={form[field.name] ?? ""}
                                onChange={handleChange}
                                required={!field.optional}
                            >
                                <option value="">
                                    Select {field.label}
                                </option>

                                {getOptions(field).map(option => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <input
                                name={field.name}
                                type={field.type || "text"}
                                placeholder={field.label}
                                value={form[field.name] ?? ""}
                                onChange={handleChange}
                                required={!field.optional}
                            />
                        )}
                    </div>
                ))}

                <div className="form-buttons">
                    <button type="submit">
                        {editingId !== null ? "Update" : "Add"} {title}
                    </button>

                    {editingId !== null && (
                        <button
                            type="button"
                            className="secondary"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {/* Search and Filters */}
            <div className="filter-bar">
                <input
                    placeholder={`Search ${title}...`}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    <option value="all">All</option>

                    {stateKey === "clubs" && leagues.map(league => (
                        <option key={league.id} value={league.id}>
                            {getDisplayValue(league.name)}
                        </option>
                    ))}

                    {stateKey === "players" && clubs.map(club => (
                        <option key={club.id} value={club.id}>
                            {getDisplayValue(club.name)}
                        </option>
                    ))}

                    {stateKey === "matches" && (
                        <>
                            <option value="À venir">À venir</option>
                            <option value="Terminé">Terminé</option>
                        </>
                    )}
                </select>

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="name">Sort by name</option>

                    {stateKey === "matches" && (
                        <option value="date">Sort by date</option>
                    )}
                </select>
            </div>

            {/* Data Table */}
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            {fields.map(field => (
                                <th key={field.name}>
                                    {field.label}
                                </th>
                            ))}
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {sortedItems.map(item => (
                            <tr key={item.id}>
                                {fields.map(field => {
                                    let value = item[field.name];

                                    if (field.name === "leagueId") {
                                        value = leagues.find(
                                            league =>
                                                league.id === Number(value)
                                        )?.name || value;
                                    }

                                    if (
                                        field.name === "clubId" ||
                                        field.name === "homeClubId" ||
                                        field.name === "awayClubId"
                                    ) {
                                        value = clubs.find(
                                            club =>
                                                club.id === Number(value)
                                        )?.name || value;
                                    }

                                    return (
                                        <td key={field.name}>
                                            {getDisplayValue(value)}
                                        </td>
                                    );
                                })}

                                <td className="action-buttons">
                                    <Link
                                        to={`/${stateKey === "matches" ? "matchs" : stateKey}/${item.id}`}
                                    >
                                        <button
                                            type="button"
                                            className="details-btn"
                                        >
                                            Details
                                        </button>
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="danger"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {sortedItems.length === 0 && (
                            <tr>
                                <td colSpan={fields.length + 1}>
                                    No data found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </main>
    );
}

export default Management;
