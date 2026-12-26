<?php

function getJsonInput()
{
    $input = file_get_contents('php://input');

    $data = json_decode($input, true);

    return is_array($data) ? $data : [];
}

function validateId($id)
{
    return filter_var($id, FILTER_VALIDATE_INT) !== false
        && (int) $id > 0;
}
