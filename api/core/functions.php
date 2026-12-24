<?php
$baseUrl = getBaseUrl();
$acceptedFormats = array('gif', 'png', 'jpg', 'GIF', 'JPG', 'PNG', 'jpeg', 'JPEG', 'jfif', 'webp', 'WEBP', 'JFIF');
function forceVal($str)
{
  global $pdo;
  $str = str_replace(array('`', '\'', '#', '"'), '', $str);
  //        $str=my_real_escape_string($str,$pdo);
  return trim($str);
}

//convert persian date to latin date
function per_to_latin($per_date)
{
  $per_date = str_replace('-', '/', $per_date);
  $arr_temp = explode('/', $per_date);
  $gdate = jalali_to_gregorian($arr_temp[0], $arr_temp[1], $arr_temp[2]);
  $year = $gdate[0];
  if (strlen($gdate[1]) == 1)
    $month = '0' . $gdate[1];
  else
    $month = $gdate[1];
  if (strlen($gdate[2]) == 1)
    $day = '0' . $gdate[2];
  else
    $day = $gdate[2];
  $latin_date = $year . '/' . $month . '/' . $day;
  return $latin_date;
}

//convert latin date to persian date
function latin_to_per($latin_date, $format)
{
  $latin_date = str_replace('-', '/', $latin_date);
  if ($format == 'date') {
    $arr_temp = explode(' ', $latin_date);
    $arr_date = explode('/', $arr_temp[0]);
    $arr_temp = gregorian_to_jalali($arr_date[0], $arr_date[1], $arr_date[2]);
    $str_date = implode('/', $arr_temp);
    return $str_date;
  } elseif ($format == 'date_time') {
    $arr_temp1 = explode(' ', $latin_date);
    $arr_date = explode('/', $arr_temp1[0]);
    $arr_temp = gregorian_to_jalali($arr_date[0], $arr_date[1], $arr_date[2]);
    $str_date = implode('/', $arr_temp) . ' ' . $arr_temp1[1];
    return $str_date;
  }
}


//set a random name for images
function generateFileName($dir, $OriginalFilename)
{
  $OriginalFilename = str_replace(' ', '_', $OriginalFilename);
  $OriginalFilename = str_replace('(', '', $OriginalFilename);
  $OriginalFilename = str_replace(')', '', $OriginalFilename);
  $FileCounter = 1;
  $filename = pathinfo($OriginalFilename, PATHINFO_FILENAME);
  $extension = pathinfo($OriginalFilename, PATHINFO_EXTENSION);
  $FinalFilename = $OriginalFilename;
  while (fileExists($dir . $FinalFilename))
    $FinalFilename = $filename . '_' . $FileCounter++ . '.' . $extension;
  return $FinalFilename;
}

function ins_test($data)
{
  global $pdo;
  $insert = $pdo->prepare("insert into test(name)values(:name)");
  $insert->execute(array(
    ':name' => $data
  ));
}

function fileExists($filePath)
{
  return is_file($filePath) && file_exists($filePath);
}

function getBaseUrl()
{
  if (isset($_SERVER['HTTPS'])) {
    $protocol = ($_SERVER['HTTPS'] && $_SERVER['HTTPS'] != "off") ? "https" : "http";
  } else {
    $protocol = 'http';
  }
  $temp = explode('/', $_SERVER["REQUEST_URI"]);
  return $protocol . "://" . $_SERVER['HTTP_HOST'] . '/' . $temp[1] . '/';
}

function sendByBaseNumber($to, $bodyId, $vars)
{
  global $local;
  if ($local == 'n') {
    ini_set("soap.wsdl_cache_enabled", "0");
    $sms_client = new SoapClient('https://api.payamak-panel.com/post/Send.asmx?wsdl', array('encoding' => 'UTF-8'));

    $parameters['username'] = "irajmilani";
    $parameters['password'] = "BerimB@B@Az31226";
    $parameters['to'] = $to;
    $parameters['from'] = "500040006467";
    $parameters['text'] = $vars;
    $parameters['bodyId'] = $bodyId;
    $parameters['isflash'] = false;

    $sms_client->SendByBaseNumber($parameters)->SendByBaseNumberResult;
  }
}

function getMonthName($month)
{
  switch ($month) {
    case '01':
    case '1':
      return 'فروردین';
    case '02':
    case '2':
      return 'اردیبهشت';
    case '03':
    case '3':
      return 'خرداد';
    case '04':
    case '4':
      return 'تیر';
    case '05':
    case '5':
      return 'مرداد';
    case '06':
    case '6':
      return 'شهریور';
    case '07':
    case '7':
      return 'مهر';
    case '08':
    case '8':
      return 'آبان';
    case '09':
    case '9':
      return 'آذر';
    case '10':
      return 'دی';
    case '11':
      return 'بهمن';
    case '12':
      return 'اسفند';
  }
}

function persianDate($persianDate)
{
  $temp = explode('/', $persianDate);
  $month = getMonthName($temp[1]);
  return $temp[2] . ' ' . $month . ' ' . $temp[0];
}

function getRandomStringRandomInt($length = 16)
{
  $stringSpace = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  $pieces = [];
  $max = mb_strlen($stringSpace, '8bit') - 1;
  for ($i = 0; $i < $length; ++$i) {
    $pieces[] = $stringSpace[random_int(0, $max)];
  }
  return implode('', $pieces);
}

function send_mail($sender, $to, $body, $title = 'school management system')
{
  $mail = new PHPMailer();
  $mail->IsHTML(true);
  $mail->AddReplyTo($sender, "school management system");
  $mail->SetFrom($sender, 'school management system');
  $mail->AddReplyTo($sender, "school management system");
  $address = $to;
  $mail->AddAddress($address, $to);
  $mail->Subject = $title;
  $mail->AltBody = $body;
  $mail->Body = $body;
  $mail->CharSet = 'UTF-8';
  $mail->Send();
}

function getScoreMessage($score, $examName)
{
  global $pdo;
  $sql = "select * from setting";
  $query = $pdo->query($sql);
  $fetch = $query->fetch();
  if ($score === 0)
    return $fetch['categoryOneText'];
  elseif ($score === 25 or $score === 5)
    return $fetch['categoryTwoText'];
  elseif ($score === 50 or $score === 10)
    return $fetch['categoryThreeText'];
  elseif ($score === 75 or $score === 15)
    return $fetch['categoryFourText'];
  elseif ($score === 100 or $score === 20)
    return $fetch['categoryFiveText'];
}

function getBuffetPrice($buffetId)
{
  global $pdo;
  $sql = "select * from buffet where id='$buffetId'";
  $query = $pdo->query($sql);
  $fetch = $query->fetch();
  return $fetch['price'];
}

function getServiceBuffetPrice($serviceId)
{
  global $pdo;
  $sql = "select * from service_buffet where serviceId='$serviceId'";
  $query = $pdo->query($sql);
  $sum = 0;
  while ($fetch = $query->fetch()) {
    $sum += ($fetch['price'] * $fetch['count']);
  }
  return $sum;
}

function getFinisherUsername($userId)
{
  global $pdo;
  if ($userId) {
    $sql = "select * from admin where id='$userId'";
    $query = $pdo->query($sql);
    if ($query->rowCount()) {
      $fetch = $query->fetch();
      return $fetch['username'];
    }
  } else {
    return 'نامشخص';
  }
}

function getAddedJoystickPrice($consoleId, $count)
{
  global $pdo;
  $sql = "select * from console left join consoletype on console.typeId=consoletype.id where console.id='$consoleId'";
  $query = $pdo->query($sql);
  if ($query->rowCount()) {
    $fetch = $query->fetch();
    $addedJoystickPrice = $fetch['addedJoystick'];
    return $count * $addedJoystickPrice;
  }
  return '';
}

function updateOrder($orderId, $adminId)
{
  global $pdo;
  global $currentDateTime;
  $sql = "select * from order_products where orderId='$orderId'";
  $query = $pdo->query($sql);
  $count = 0;
  $price = 0;
  $fixedPrice = 0;

  while ($fetch = $query->fetch()) {
    $count += $fetch['count'];
    $price += $fetch['price'] * $fetch['count'];
    $fixedPrice += $fetch['fixedPrice'] * $fetch['count'];
  }

  $update = $pdo->prepare("update orders set count=:count,price=:price,fixedPrice=:fixedPrice,editor=:editor,edited=:edited where id=:id");
  $update->execute(array(
    ':count' => $count,
    ':price' => $price,
    ':fixedPrice' => $fixedPrice,
    ':editor' => $adminId,
    ':edited' => $currentDateTime,
    ':id' => $orderId
  ));
}


function getAccessibleAccountIds(
  int $adminId,
  ?int $companyId = null
): array {

  global $pdo;

  /*
  |--------------------------------------------------------------------------
  | Check Admin
  |--------------------------------------------------------------------------
  */

  $stmt = $pdo->prepare("
    SELECT main
    FROM admin
    WHERE id = ?
    LIMIT 1
  ");

  $stmt->execute([$adminId]);

  $admin = $stmt->fetch(PDO::FETCH_ASSOC);

  if (!$admin) {
    return [];
  }


  /*
  |--------------------------------------------------------------------------
  | Main Admin
  |--------------------------------------------------------------------------
  |
  | ادمین اصلی به تمام حساب‌ها دسترسی دارد.
  | اگر companyId ارسال شده باشد،
  | فقط حساب‌های همان شرکت برگردانده می‌شوند.
  |
  */

  if ($admin['main'] === 'y') {

    if ($companyId !== null && $companyId > 0) {

      $stmt = $pdo->prepare("
        SELECT id
        FROM account
        WHERE companyId = ?
        ORDER BY id ASC
      ");

      $stmt->execute([$companyId]);
    } else {

      $stmt = $pdo->query("
        SELECT id
        FROM account
        ORDER BY id ASC
      ");
    }

    return array_map(
      'intval',
      $stmt->fetchAll(PDO::FETCH_COLUMN)
    );
  }


  /*
  |--------------------------------------------------------------------------
  | Normal Admin
  |--------------------------------------------------------------------------
  |
  | ادمین معمولی فقط به حساب‌هایی دسترسی دارد
  | که در admin_permissions برای او ثبت شده‌اند.
  |
  */


  /*
  |--------------------------------------------------------------------------
  | Company Filter
  |--------------------------------------------------------------------------
  |
  | اگر companyId ارسال شده باشد،
  | فقط حساب‌های همان شرکت بررسی می‌شوند.
  |
  */

  if ($companyId !== null && $companyId > 0) {

    $stmt = $pdo->prepare("
      SELECT DISTINCT a.id
      FROM account a
      INNER JOIN admin_permissions ap
        ON ap.accountId = a.id
      WHERE ap.adminId = ?
      AND a.companyId = ?
      AND ap.accountId > 0
      ORDER BY a.id ASC
    ");

    $stmt->execute([
      $adminId,
      $companyId
    ]);
  } else {

    /*
    |--------------------------------------------------------------------------
    | No Company Filter
    |--------------------------------------------------------------------------
    |
    | رفتار قبلی:
    | تمام حساب‌هایی که به صورت مستقیم در
    | admin_permissions برای کاربر ثبت شده‌اند.
    |
    */

    $stmt = $pdo->prepare("
      SELECT DISTINCT accountId
      FROM admin_permissions
      WHERE adminId = ?
      AND accountId > 0
      ORDER BY accountId ASC
    ");

    $stmt->execute([
      $adminId
    ]);
  }


  return array_map(
    'intval',
    $stmt->fetchAll(PDO::FETCH_COLUMN)
  );
}
