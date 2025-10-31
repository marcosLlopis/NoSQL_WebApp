import React, { Component } from "react";
import CourseDataService from "../services/course.service";

import { TextField, Button, withStyles } from "@material-ui/core"
import { styles } from "../css-common"

class AddCourse extends Component {
    constructor(props) {
        super(props);
        this.onChangeTitle = this.onChangeTitle.bind(this);
        this.onChangeDescription = this.onChangeDescription.bind(this);
        this.saveCourse = this.saveCourse.bind(this);
        this.newCourse = this.newCourse.bind(this);

        this.state = {
            id: null,
            title: "",
            description: "",
            published: false,

            submitted: false,
            error: null
        };
    }

    onChangeTitle(e) {
        this.setState({
            title: e.target.value
        });
    }

    onChangeDescription(e) {
        this.setState({
            description: e.target.value
        });
    }

    saveCourse() {
        var data = {
            title: this.state.title,
            description: this.state.description
        };

        CourseDataService.create(data)
            .then(response => {
                // On success, navigate to the courses list so the new course is visible
                console.log("Create response:", response.data);
                this.setState({
                    id: response.data.id,
                    title: response.data.title,
                    description: response.data.description,
                    published: response.data.published,
                    submitted: true,
                    error: null
                }, () => {
                    // If history is available (Route renders this component) navigate to /courses
                    if (this.props && this.props.history && this.props.history.push) {
                        this.props.history.push('/courses');
                    }
                });
            })
            .catch(e => {
                console.error(e);
                this.setState({ error: (e.response && e.response.data && e.response.data.message) || e.message || 'Error creating course' });
            });
    }

    newCourse() {
        this.setState({
            id: null,
            title: "",
            description: "",
            published: false,

            submitted: false
        });
    }

    render() {
        const { classes } = this.props

        return (
            <React.Fragment>
                {this.state.submitted ? (
                    <div className={classes.form}>
                        <h4>You submitted successfully!</h4>
                        <Button
                            size="small"
                            color="primary"
                            variant="contained"
                            onClick={this.newCourse}>
                            Add
                        </Button>
                    </div>
                ) : (
                        <div className={classes.form}>
                            {this.state.error && (
                                <div style={{ color: 'red', marginBottom: 12 }}>
                                    {this.state.error}
                                </div>
                            )}
                            <div className={classes.textField}>
                                <TextField
                                    label="Title"
                                    name="title"
                                    value={this.state.title}
                                    onChange={this.onChangeTitle}
                                    required
                                />
                            </div>

                            <div className={classes.textField}>
                                <TextField
                                    label="Description"
                                    name="description"
                                    value={this.state.description}
                                    onChange={this.onChangeDescription}
                                    required
                                />
                            </div>

                            <Button
                                size="small"
                                color="primary"
                                variant="contained"
                                onClick={this.saveCourse}>
                                Submit
                            </Button>
                        </div>
                    )}
            </React.Fragment>
        );
    }
}

export default withStyles(styles)(AddCourse)