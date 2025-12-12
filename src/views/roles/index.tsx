'use client';
import React from 'react';
import { Button, Card, Checkbox, Grid, Input } from '@mui/material';
import { Label } from '@mui/icons-material';

const MaintainRoles = () => {
    return (
        <Card className="max-w-lg mx-auto p-8 shadow-lg rounded-lg bg-background mt-20">
            {/* Header Section */}
            <Grid className="mb-2" container justifyContent="space-between" alignItems="center">
                <Grid item>
                    <h2 className="text-2xl font-semibold text-primary">Maintain Role</h2>
                </Grid>
                <Grid item>
                    <Grid container spacing={2}>
                        <Grid item>
                            <Button
                                className="bg-primary text-white hover:bg-primary-dark py-2 px-6 rounded-md"
                            >
                                Save
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="outline"
                                className="cursor-pointer hover:border-secondary-dark hover:bg-secondary-light py-2 px-6 rounded-md"
                            >
                                Cancel
                            </Button>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>

            {/* Form Section */}
            <div >
                <form>
                    <Grid style={{display:'flex', flexDirection:"column" , gap:'14px'}} container>
                        {/* Role Name Input */}
                        <Grid item xs={12}>
                            <Label className="text-md">Role Name</Label>
                            <Input
                                placeholder="Role name"
                                className="mt-2 w-full bg-input-background  focus:ring-2 focus:ring-primary rounded-lg py-6 px-4"
                            />
                        </Grid>

                        {/* "Is Active" Checkbox Below Input */}
                        <Grid item xs={12}>
                            <div className="flex items-center">
                                <Checkbox
                                    id="isActive"
                                    className="text-checkbox-color"
                                />
                                <Label htmlFor="isActive" className="ml-2 text-sm">
                                    Is Active
                                </Label>
                            </div>
                        </Grid>
                    </Grid>
                </form>
            </div>
        </Card>
    );
};

export default MaintainRoles;
